import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import sharp from "sharp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { exportBackup, restoreBackup, validateBackup } from "@/lib/backups/service";
import { loadChatImages, selectChatImages } from "@/lib/chat/chat-image-context";
import { readChatAttachments } from "@/lib/chat/chat-data";
import { createWorkspaceRepository } from "@/lib/workspace/repository";
import { bootstrapDatabase } from "@/server/database/bootstrap";
import { closeDatabase, getDatabase } from "@/server/database/client";
import { runMigrations } from "@/server/database/migrations";
import { ensureLocalDataDirectories } from "@/server/database/paths";
import { createAttachmentRepository } from "@/server/database/repositories/attachment-repository";

const mocks = vi.hoisted(() => ({ auth: vi.fn(), scope: vi.fn() }));
vi.mock("@/lib/auth/session", () => ({ getCurrentAuthContext: mocks.auth }));
vi.mock("@/lib/workspace/service", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/workspace/service")>()),
  getWorkspaceScope: mocks.scope,
  getWorkspaceRepository: () => createWorkspaceRepository(),
}));

import { DELETE, GET, POST } from "./route";

let root: string;
let companyId: string;
const conversationId = "image-chat";
const folder = () => path.join(root, "uploads", "chat");
const url = (id: string, preview = false) =>
  `http://localhost/api/chat/attachments?${new URLSearchParams({ companyId, conversationId, id, ...(preview ? { preview: "1" } : {}) })}`;
const bitmap = () =>
  sharp({ create: { width: 30, height: 20, channels: 3, background: "purple" } })
    .png()
    .toBuffer();
const upload = (id: string, file: File) => {
  const body = new FormData();
  body.set("file", file);
  return POST(new Request(url(id), { method: "POST", body }));
};

beforeEach(async () => {
  root = await mkdtemp(path.join(os.tmpdir(), "powermeta4-chat-images-"));
  vi.stubEnv("POWERMETA4_DATA_DIR", root);
  await ensureLocalDataDirectories(root);
  const database = getDatabase();
  runMigrations(database);
  bootstrapDatabase(database);
  const row = database.prepare("SELECT id FROM companies LIMIT 1").get();
  if (typeof row?.id !== "string") throw new Error("Falta la empresa de prueba.");
  companyId = row.id;
  await createWorkspaceRepository().createConversation(companyId, conversationId);
  mocks.auth.mockResolvedValue({ authContext: {} });
  mocks.scope.mockResolvedValue({ activeCompanyId: companyId, companies: [{ id: companyId }] });
});

afterEach(async () => {
  closeDatabase();
  vi.unstubAllEnvs();
  vi.resetAllMocks();
  if (root) await rm(root, { recursive: true, force: true });
});

describe("adjuntos de imagen del chat", () => {
  it("conserva la imagen retirada al editar en la rama original y la elimina al borrar la conversación", async () => {
    const id = crypto.randomUUID();
    const removedId = crypto.randomUUID();
    const png = await bitmap();
    const uploaded = await upload(
      id,
      new File([new Uint8Array(png)], "captura.png", { type: "image/png" }),
    );
    expect(uploaded.status).toBe(201);
    expect((await upload(removedId, new File([new Uint8Array(png)], "otra.png"))).status).toBe(201);
    expect((await GET(new Request(url(id, true)))).status).toBe(404);
    const repository = createWorkspaceRepository();
    const original = await repository.upsertMessage({
      companyId,
      conversationId,
      id: "user",
      role: "user",
      content: "Describe la captura",
      status: "complete",
      attachmentIds: [id, removedId],
    });
    const refs = readChatAttachments(original.content);
    expect(refs.map((ref) => ref.id)).toEqual([id, removedId]);
    await repository.upsertMessage({
      companyId,
      conversationId,
      id: "edited",
      role: "user",
      content: "Describe los colores",
      status: "complete",
      attachmentIds: [id],
      editSourceId: "user",
    });
    const afterReload = await repository.getConversation(companyId, conversationId);
    const edited = afterReload.messages.find((message) => message.id === "edited");
    expect(edited && readChatAttachments(edited.content)).toEqual([refs[0]]);
    const persistedOriginal = afterReload.messages.find((message) => message.id === "user");
    expect(persistedOriginal && readChatAttachments(persistedOriginal.content)).toEqual(refs);
    expect((await GET(new Request(url(removedId, true)))).status).toBe(200);
    expect(
      (await loadChatImages(companyId, conversationId, refs, new AbortController().signal))
        .images[0].url,
    ).toMatch(/^data:image\/jpeg;base64,/);
    expect(
      (await loadChatImages("otro", conversationId, refs, new AbortController().signal)).images,
    ).toEqual([]);
    const response = await GET(new Request(url(id, true)));
    expect(response.headers.get("content-type")).toBe("image/png");
    expect(response.headers.get("content-disposition")).toMatch(/^inline/);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect((await GET(new Request(url(id)))).headers.get("content-disposition")).toMatch(
      /^attachment/,
    );
    mocks.scope.mockResolvedValueOnce({ activeCompanyId: "otro", companies: [{ id: companyId }] });
    expect((await GET(new Request(url(id, true)))).status).toBe(403);
    mocks.auth.mockResolvedValueOnce(null);
    expect((await GET(new Request(url(id, true)))).status).toBe(401);
    expect((await DELETE(new Request(url(id), { method: "DELETE" }))).status).toBe(204);
    expect(await readFile(path.join(folder(), id))).toEqual(png);

    const backup = await exportBackup();
    const validated = await validateBackup(backup.bytes, "debug-backup-session");
    await restoreBackup(validated.importId, "debug-backup-session");
    const restored = createWorkspaceRepository();
    expect((await restored.getConversation(companyId, conversationId)).messages).toHaveLength(2);
    expect(await readFile(path.join(folder(), id))).toEqual(png);
    expect(await readFile(path.join(folder(), removedId))).toEqual(png);
    await restored.deleteConversation(companyId, conversationId);
    expect(createAttachmentRepository().get(companyId, conversationId, id)).toBeNull();
    await expect(readFile(path.join(folder(), id))).rejects.toMatchObject({ code: "ENOENT" });
    await expect(readFile(path.join(folder(), removedId))).rejects.toMatchObject({
      code: "ENOENT",
    });
    expect((await GET(new Request(url(id, true)))).status).toBe(404);
  });

  it("rechaza imágenes que no coinciden con su extensión y permite quitar borradores", async () => {
    const id = crypto.randomUUID();
    const png = await bitmap();
    expect((await upload(id, new File([new Uint8Array(png)], "captura.jpg"))).status).toBe(422);
    expect((await upload(id, new File(["texto"], "captura.png"))).status).toBe(422);
    expect((await upload(id, new File([new Uint8Array(png)], "captura.png"))).status).toBe(201);
    expect((await DELETE(new Request(url(id), { method: "DELETE" }))).status).toBe(204);
    await expect(readFile(path.join(folder(), id))).rejects.toMatchObject({ code: "ENOENT" });
  });

  it("recupera imágenes mencionadas solo si pertenecen a la rama activa", async () => {
    const id = crypto.randomUUID();
    const png = await bitmap();
    await upload(id, new File([new Uint8Array(png)], "captura.png"));
    const repository = createWorkspaceRepository();
    const original = await repository.upsertMessage({
      companyId,
      conversationId,
      id: "user",
      role: "user",
      content: "Describe la captura",
      status: "complete",
      attachmentIds: [id],
    });
    const followUp = {
      ...original,
      id: "follow-up",
      parentMessageId: original.id,
      content: "¿De qué color es el botón?",
    };
    const unrelated = { ...followUp, content: "Recomiéndame una novela." };
    const named = { ...followUp, content: "Revisa captura.png" };
    const noOtherFollowUps = () => false;
    expect(
      selectChatImages([original, followUp], noOtherFollowUps).refs.map((ref) => ref.id),
    ).toEqual([id]);
    expect(selectChatImages([original, unrelated], noOtherFollowUps).refs).toEqual([]);
    expect(
      selectChatImages([original, unrelated, named], noOtherFollowUps).refs.map((ref) => ref.id),
    ).toEqual([id]);
    expect(selectChatImages([named], noOtherFollowUps).refs).toEqual([]);
    const aborted = AbortSignal.abort();
    await expect(
      loadChatImages(companyId, conversationId, readChatAttachments(original.content), aborted),
    ).rejects.toMatchObject({ name: "AbortError" });
  });
});
