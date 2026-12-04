import { DatabaseSync } from "node:sqlite";

import { afterEach, describe, expect, it } from "vitest";

import { bootstrapDatabase } from "@/server/database/bootstrap";
import { runMigrations } from "@/server/database/migrations";
import { createWorkspaceRepository } from "@/lib/workspace/repository";
import { createCompanyRepository } from "@/server/database/repositories/company-repository";
import { createAttachmentRepository } from "@/server/database/repositories/attachment-repository";
import { PEOPLENET_RECIPE_PART, readChatAttachments, readChatSources } from "@/lib/chat/chat-data";

const databases: DatabaseSync[] = [];
const AUTH = {
  mode: "debug" as const,
  username: "DEBUG",
  canUseMeta4: false,
  societyCode: null,
  availableSocieties: [] as Array<"CYC" | "IBER" | "COLL">,
};

const createRepository = () => {
  const database = new DatabaseSync(":memory:");
  database.exec("PRAGMA foreign_keys = ON");
  runMigrations(database);
  bootstrapDatabase(database);
  databases.push(database);
  return {
    database,
    repository: createWorkspaceRepository(database),
  };
};

afterEach(() => {
  while (databases.length > 0) databases.pop()?.close();
});

describe("workspace repository", () => {
  it("serializes only the safe auth view into the workspace snapshot", async () => {
    const { repository } = createRepository();
    const authWithServerOnlyFields = {
      mode: "debug" as const,
      username: "DEBUG",
      canUseMeta4: false,
      societyCode: null,
      availableSocieties: [],
      sessionId: "internal-browser-session",
      cookieHash: "hash-only",
      nonce: "opaque-cookie-value",
      expiresAt: new Date("2026-09-01T00:00:00.000Z"),
    };

    const snapshot = await repository.getSnapshot(authWithServerOnlyFields);

    expect(snapshot.auth).toEqual({
      mode: "debug",
      username: "DEBUG",
      canUseMeta4: false,
      societyCode: null,
      availableSocieties: [],
      offline: false,
    });
    expect(JSON.stringify(snapshot)).not.toContain("sessionId");
    expect(JSON.stringify(snapshot)).not.toContain("cookieHash");
    expect(JSON.stringify(snapshot)).not.toContain("opaque-cookie-value");
    expect(JSON.stringify(snapshot)).not.toContain("expiresAt");
    expect("session" in snapshot).toBe(false);
  });

  it("filters Meta4 snapshots to the authenticated societies", async () => {
    const { database, repository } = createRepository();
    const companies = createCompanyRepository(database);
    companies.ensureSocietyCompanySync("CYC");
    companies.ensureSocietyCompanySync("IBER");
    companies.ensureSocietyCompanySync("COLL");

    const snapshot = await repository.getSnapshot({
      mode: "meta4",
      username: "usuario",
      canUseMeta4: true,
      societyCode: "CYC",
      availableSocieties: ["CYC", "IBER"],
    });

    expect(snapshot.companies.map((company) => company.name)).toEqual(["CYC", "IBER"]);
    expect(snapshot.auth).toEqual({
      mode: "meta4",
      username: "usuario",
      canUseMeta4: true,
      societyCode: "CYC",
      availableSocieties: ["CYC", "IBER"],
      offline: false,
    });
  });

  it("bootstraps once, isolates companies and cascades their data", async () => {
    const { database, repository } = createRepository();

    const firstSnapshot = await repository.getSnapshot(AUTH);
    const initialCompany = firstSnapshot.companies[0];
    if (!initialCompany) throw new Error("The bootstrap company was not created");
    expect(firstSnapshot.companies).toHaveLength(1);
    expect(initialCompany.name).toBe("Empresa local");

    const secondCompany = await repository.createCompany({
      id: "company-second",
      name: "Otra empresa",
      clientMutationId: "11111111-1111-4111-8111-111111111111",
    });
    const repeatedCompany = await repository.createCompany({
      id: "company-second",
      name: "Otra empresa",
      clientMutationId: "11111111-1111-4111-8111-111111111111",
    });
    expect(repeatedCompany.id).toBe(secondCompany.id);

    const firstConversation = await repository.createConversation(
      initialCompany.id,
      "conversation-first",
      "22222222-2222-4222-8222-222222222222",
    );
    const secondConversation = await repository.createConversation(
      secondCompany.id,
      "conversation-second",
      "33333333-3333-4333-8333-333333333333",
    );
    expect(
      await repository.createConversation(
        secondCompany.id,
        "conversation-second",
        "33333333-3333-4333-8333-333333333333",
      ),
    ).toMatchObject({ id: secondConversation.id });

    await repository.upsertMessage({
      companyId: initialCompany.id,
      conversationId: firstConversation.id,
      id: "message-first",
      role: "user",
      content: [{ type: "text", text: "Aislado" }],
      status: "complete",
      clientMutationId: "44444444-4444-4444-8444-444444444444",
    });
    await repository.upsertMessage({
      companyId: secondCompany.id,
      conversationId: secondConversation.id,
      id: "message-second",
      role: "assistant",
      content: [{ type: "text", text: "Persistido" }],
      status: "incomplete",
      clientMutationId: "55555555-5555-4555-8555-555555555555",
    });
    await repository.recordToolVisit(secondCompany.id, "users.consult");

    await expect(
      repository.getConversation(secondCompany.id, firstConversation.id),
    ).rejects.toThrow(/no pertenece/);

    const secondWorkspace = (await repository.getSnapshot(AUTH)).workspaces[secondCompany.id];
    expect(secondWorkspace?.recentTools[0]?.toolId).toBe("users.consult");

    expect(await repository.deleteCompany(secondCompany.id)).toBe(initialCompany.id);
    expect(database.prepare("SELECT COUNT(*) AS count FROM companies").get()?.count).toBe(1);
    expect(database.prepare("SELECT COUNT(*) AS count FROM conversations").get()?.count).toBe(1);
    expect(database.prepare("SELECT COUNT(*) AS count FROM messages").get()?.count).toBe(1);
    expect(database.prepare("SELECT COUNT(*) AS count FROM workspace_settings").get()?.count).toBe(
      1,
    );
    expect(database.prepare("SELECT COUNT(*) AS count FROM tool_activity").get()?.count).toBe(0);
    await expect(repository.deleteCompany(initialCompany.id)).rejects.toThrow(/última empresa/);
  });

  it("preserves branch messages and persists the selected head", async () => {
    const { repository } = createRepository();
    const company = (await repository.getSnapshot(AUTH)).companies[0];
    if (!company) throw new Error("The bootstrap company was not created");
    const conversation = await repository.createConversation(company.id, "conversation-branches");

    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "root-user",
      role: "user",
      content: [{ type: "text", text: "Pregunta" }],
      status: "complete",
      generationId: "generation-root",
      sequence: 1,
    });
    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "branch-a",
      role: "assistant",
      content: [{ type: "text", text: "Respuesta A" }],
      status: "complete",
      parentMessageId: "root-user",
      generationId: "generation-a",
      sequence: 2,
    });
    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "branch-b",
      role: "assistant",
      content: [{ type: "text", text: "Respuesta B" }],
      status: "complete",
      parentMessageId: "root-user",
      generationId: "generation-b",
      sequence: 2,
    });

    await repository.setConversationHead(company.id, conversation.id, "branch-b");
    const restored = await repository.getConversation(company.id, conversation.id);
    expect(restored.headMessageId).toBe("branch-b");
    expect(restored.messages.map((message) => message.id)).toEqual([
      "root-user",
      "branch-a",
      "branch-b",
    ]);
    expect(restored.messages.find((message) => message.id === "branch-b")).toMatchObject({
      parentMessageId: "root-user",
      generationId: "generation-b",
      sequence: 2,
    });
  });

  it("finalizes a response and its conversation head atomically and idempotently", async () => {
    const { database, repository } = createRepository();
    const company = (await repository.getSnapshot(AUTH)).companies[0];
    if (!company) throw new Error("The bootstrap company was not created");
    const conversation = await repository.createConversation(company.id, "conversation-finalize");

    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "assistant-final",
      role: "assistant",
      content: [],
      status: "running",
      generationId: "generation-final",
      sequence: 0,
    });

    const first = await repository.finalizeMessage({
      companyId: company.id,
      conversationId: conversation.id,
      messageId: "assistant-final",
      content: [{ type: "text", text: "Respuesta final" }],
      status: "complete",
      generationId: "generation-final",
      sequence: 1,
      clientMutationId: "66666666-6666-4666-8666-666666666666",
    });
    const repeated = await repository.finalizeMessage({
      companyId: company.id,
      conversationId: conversation.id,
      messageId: "assistant-final",
      content: [{ type: "text", text: "Contenido obsoleto" }],
      status: "failed",
      generationId: "generation-final",
      sequence: 1,
      clientMutationId: "66666666-6666-4666-8666-666666666666",
    });

    expect(first.status).toBe("complete");
    expect(repeated.content).toEqual(first.content);
    expect(
      database
        .prepare("SELECT head_message_id FROM conversations WHERE id = ?")
        .get(conversation.id)?.head_message_id,
    ).toBe("assistant-final");
    expect(
      database.prepare("SELECT COUNT(*) AS count FROM idempotency_receipts").get()?.count,
    ).toBe(1);
  });

  it("recovers abandoned running messages as incomplete without resuming them", async () => {
    const { database, repository } = createRepository();
    const company = (await repository.getSnapshot(AUTH)).companies[0];
    if (!company) throw new Error("The bootstrap company was not created");
    const conversation = await repository.createConversation(company.id, "conversation-recovery");
    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "assistant-abandoned",
      role: "assistant",
      content: [{ type: "text", text: "Parcial" }],
      status: "running",
      generationId: "generation-abandoned",
      sequence: 2,
    });

    expect(
      (await repository.getSnapshot(AUTH)).workspaces[company.id]?.chats[0]?.messages[0]?.status,
    ).toBe("running");
    const snapshot = await createWorkspaceRepository(database).getSnapshot(AUTH);
    const recovered = snapshot.workspaces[company.id]?.chats[0]?.messages[0];
    expect(recovered).toMatchObject({ status: "incomplete", errorCode: "PROCESS_RESTARTED" });
    expect(snapshot.workspaces[company.id]?.chats[0]?.headMessageId).toBe("assistant-abandoned");
  });

  it("keeps a running message when the repository reloads on the same connection", async () => {
    const { database } = createRepository();
    const recovery = { done: false };
    const repository = createWorkspaceRepository(database, recovery);
    const { activeCompanyId } = await repository.getSnapshot(AUTH);
    if (!activeCompanyId) throw new Error("Company missing");
    const conversation = await repository.createConversation(activeCompanyId, "reload");
    await repository.upsertMessage({
      companyId: activeCompanyId,
      conversationId: conversation.id,
      id: "assistant-running",
      role: "assistant",
      content: [{ type: "text", text: "Parcial" }],
      status: "running",
      generationId: "generation-running",
      sequence: 2,
    });

    const snapshot = await createWorkspaceRepository(database, recovery).getSnapshot(AUTH);
    expect(snapshot.workspaces[activeCompanyId]?.chats[0]?.messages[0]?.status).toBe("running");
  });

  it("links attachments to the right conversation, copies references on edit and preserves server sources", async () => {
    const { database, repository } = createRepository();
    const { activeCompanyId: first } = await repository.getSnapshot(AUTH);
    if (!first) throw new Error("Company missing");
    const second = await repository.createCompany({ name: "Otra empresa" });
    await repository.createConversation(first, "original");
    await repository.createConversation(second.id, "different");
    const attachmentId = "b6694644-55e6-40da-a8ea-0f0cd02986ba";
    await createAttachmentRepository(database).create({
      companyId: first,
      conversationId: "original",
      id: attachmentId,
      fileName: "ejemplo.txt",
      mimeType: "text/plain",
      sizeBytes: 3,
      checksum: "sha-example",
      relativePath: `uploads/chat/${attachmentId}`,
    });
    const input = {
      role: "user" as const,
      status: "complete" as const,
      content: [{ type: "text" as const, text: "Resume" }],
      attachmentIds: [attachmentId],
    };
    await expect(
      repository.upsertMessage({
        ...input,
        companyId: second.id,
        conversationId: "different",
        id: "wrong",
      }),
    ).rejects.toThrow("no está disponible");
    const user = await repository.upsertMessage({
      ...input,
      companyId: first,
      conversationId: "original",
      id: "user-1",
    });
    const edit = await repository.upsertMessage({
      ...input,
      companyId: first,
      conversationId: "original",
      id: "user-2",
      editSourceId: user.id,
    });
    expect(readChatAttachments(edit.content)).toEqual(readChatAttachments(user.content));
    expect(readChatAttachments(edit.content)[0]?.id).toBe(attachmentId);

    await repository.upsertMessage({
      companyId: first,
      conversationId: "original",
      id: "assistant-1",
      role: "assistant",
      parentMessageId: edit.id,
      status: "running",
      content: [],
    });
    const sources = [
      { kind: "manual" as const, id: "manual", name: "LN4.pdf", page: 33, version: 1 },
    ];
    expect(await repository.setMessageSources(first, "original", "assistant-1", sources)).toBe(
      true,
    );
    await repository.updateMessage({
      companyId: first,
      conversationId: "original",
      messageId: "assistant-1",
      content: [{ type: "text", text: "Parcial" }],
      sequence: 1,
    });
    const complete = await repository.finalizeMessage({
      companyId: first,
      conversationId: "original",
      messageId: "assistant-1",
      content: [{ type: "text", text: "Respuesta" }],
      status: "complete",
      sequence: 2,
    });
    expect(readChatSources(complete.content)).toEqual(sources);
    expect(
      readChatSources(
        (await repository.getConversation(first, "original")).messages.find(
          ({ id }) => id === "assistant-1",
        )?.content ?? [],
      ),
    ).toEqual(sources);
  });

  it("preserves a server-owned PeopleNet recipe through finalization without exposing it", async () => {
    const { repository, database } = createRepository();
    const [company] = (await repository.getSnapshot(AUTH)).companies;
    const { id: conversationId } = await repository.createConversation(company.id, "peoplenet");
    const identifiers = { companyId: company.id, conversationId };
    const forged = { type: "data" as const, name: PEOPLENET_RECIPE_PART, data: "forged" };
    await repository.upsertMessage({
      ...identifiers,
      id: "prompt",
      role: "user",
      content: [{ type: "text", text: "Consulta" }, forged],
      status: "complete",
    });
    await repository.upsertMessage({
      ...identifiers,
      id: "answer",
      role: "assistant",
      parentMessageId: "prompt",
      generationId: "current",
      status: "running",
      content: [forged],
    });
    const sources = [
      {
        kind: "peoplenet-call" as const,
        id: "8ceede8a-16ab-4d3c-a654-c05d7e52e23d",
        name: "PeopleNet" as const,
        action: "users.consult" as const,
      },
    ];
    expect(
      await repository.setMessageSources(company.id, conversationId, "answer", sources, {
        ciphertext: "obsolete",
        generationId: "older",
      }),
    ).toBe(false);
    expect(
      await repository.setMessageSources(company.id, conversationId, "answer", sources, {
        ciphertext: "opaque-value",
        generationId: "current",
      }),
    ).toBe(true);
    expect(repository.getPeopleNetRecipe(company.id, conversationId, "answer")).toBeUndefined();
    const final = await repository.finalizeMessage({
      ...identifiers,
      messageId: "answer",
      generationId: "current",
      sequence: 1,
      status: "complete",
      content: [{ type: "text", text: "Consulta" }, forged],
    });
    expect(readChatSources(final.content)).toEqual(sources);
    expect(repository.getPeopleNetRecipe(company.id, conversationId, "answer")).toBe(
      "opaque-value",
    );
    expect(
      JSON.stringify(await repository.getConversation(company.id, conversationId)),
    ).not.toMatch(/opaque-value|forged/);
    expect(
      database.prepare("SELECT content_json FROM messages WHERE id = 'answer'").get()?.content_json,
    ).toContain("opaque-value");
  });

  it("persists user content 1013 exactly, without a newline", async () => {
    const { repository, database } = createRepository();
    const company = (await repository.getSnapshot(AUTH)).companies[0];
    if (!company) throw new Error("The bootstrap company was not created");
    const conversation = await repository.createConversation(company.id, "conversation-1013");
    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "message-1013",
      role: "user",
      content: [{ type: "text", text: "1013" }],
      status: "complete",
    });

    const stored = await repository.getConversation(company.id, conversation.id);
    const message = stored.messages.find((item) => item.id === "message-1013");
    const content = message?.content;
    expect(Array.isArray(content)).toBe(true);
    if (!Array.isArray(content)) throw new Error("Expected text parts");
    const part = content[0];
    expect(part).toEqual({ type: "text", text: "1013" });
    if (!part || typeof part === "string" || part.type !== "text" || !("text" in part)) {
      throw new Error("Expected a text part");
    }
    expect(JSON.stringify(part.text)).toBe('"1013"');
    expect([...part.text].map((char) => char.codePointAt(0))).toEqual([49, 48, 49, 51]);
    expect(part.text).not.toContain("\n");

    const row = database
      .prepare("SELECT content_json FROM messages WHERE id = ?")
      .get("message-1013") as { content_json: string };
    expect(JSON.parse(row.content_json)).toEqual([{ type: "text", text: "1013" }]);
  });

  it("persists user content hola exactly, without a newline", async () => {
    const { repository, database } = createRepository();
    const company = (await repository.getSnapshot(AUTH)).companies[0];
    if (!company) throw new Error("The bootstrap company was not created");
    const conversation = await repository.createConversation(company.id, "conversation-hola");
    await repository.upsertMessage({
      companyId: company.id,
      conversationId: conversation.id,
      id: "message-hola",
      role: "user",
      content: [{ type: "text", text: "hola" }],
      status: "complete",
    });

    const stored = await repository.getConversation(company.id, conversation.id);
    const message = stored.messages.find((item) => item.id === "message-hola");
    const content = message?.content;
    expect(Array.isArray(content)).toBe(true);
    if (!Array.isArray(content)) throw new Error("Expected text parts");
    const part = content[0];
    expect(part).toEqual({ type: "text", text: "hola" });
    if (!part || typeof part === "string" || part.type !== "text" || !("text" in part)) {
      throw new Error("Expected a text part");
    }
    expect(JSON.stringify(part.text)).toBe('"hola"');
    expect(part.text).not.toContain("\n");

    const row = database
      .prepare("SELECT content_json FROM messages WHERE id = ?")
      .get("message-hola") as { content_json: string };
    expect(JSON.parse(row.content_json)).toEqual([{ type: "text", text: "hola" }]);
  });
});
