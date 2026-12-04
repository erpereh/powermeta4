import { NextResponse } from "next/server";

import { getCurrentAuthContext, deleteSessionCookie } from "@/lib/auth/session";
import type { ChatMessage, ChatProvider } from "@/lib/ai/chat-provider";
import { getChatProvider } from "@/lib/ai/get-chat-provider";
import {
  ChatHistoryError,
  getChatAncestors,
  textContent,
  toChatHistory,
} from "@/lib/chat/chat-history";
import {
  attachmentRefsFromBranch,
  isChatImage,
  MAX_CHAT_SOURCES,
  readChatAttachments,
  readChatSources,
  type ChatSource,
} from "@/lib/chat/chat-data";
import { loadChatAttachmentContext } from "@/lib/chat/attachment-service";
import { createChatVision, loadChatImages, selectChatImages } from "@/lib/chat/chat-image-context";
import { getPeopleNetBranch } from "@/lib/chat/peoplenet-branch";
import {
  openPeopleNetRecipe,
  recipeScope,
  sealPeopleNetRecipe,
  type RunRecipe,
} from "@/lib/chat/peoplenet-recipes";
import { runPeopleNetTools } from "@/lib/chat/peoplenet-run";
import { PeopleNetScopeError } from "@/lib/chat/peoplenet-service";
import { getWorkspaceRepository, getWorkspaceScope } from "@/lib/workspace/service";
import { knowledgeRoot, readPointer } from "@/lib/knowledge/manuals/config";
import {
  citedSources,
  groundedAnswer,
  manualContext,
  manualSystem,
  NO_ANSWER_SENTENCE,
  shownAnswer,
} from "@/lib/knowledge/manuals/grounding";
import { redact } from "@/lib/knowledge/manuals/layout";
import {
  retrieveManuals,
  searchQuestion,
  type ManualEvidence,
} from "@/lib/knowledge/manuals/retrieve";
import { exactTableAnswer, parseTableLookup } from "@/lib/knowledge/manuals/manual-tables";
import {
  buildAnswerContext,
  buildAnswerSystemMessage,
  buildChatContext,
  buildGeneralSystemMessage,
  buildRagSystemMessage,
} from "@/lib/knowledge/prompt";
import { retrieveRelevantChunks } from "@/lib/knowledge/retrieval-service";

export const runtime = "nodejs";

type InternalChatEvent =
  | { type: "content"; content: [{ type: "text"; text: string }] }
  | { type: "sources"; sources: ChatSource[] }
  | { type: "error"; errorCode: string; message: string };

// Any ChatProvider implementation is expected to throw an error shaped like
// this on failure (see src/lib/ai/providers/http-compatible.ts, which
// reuses global-chat-client.ts's GlobalChatError for exactly these codes).
// Duck-typed on purpose: the route never imports a concrete provider's
// error class, only the small string contract.
const CHAT_ERROR_CODES = new Set([
  "CHAT_CONFIG_UNAVAILABLE",
  "CHAT_AUTH_FAILED",
  "CHAT_MODEL_NOT_FOUND",
  "CHAT_RATE_LIMITED",
  "CHAT_SERVICE_UNAVAILABLE",
  "CHAT_NETWORK_ERROR",
  "CHAT_IMAGE_UNAVAILABLE",
  "CHAT_INVALID_RESPONSE",
]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const sourcesWithManuals = (
  base: ChatSource[],
  manuals: ChatSource[],
  attachments: ChatSource[],
) => [
  ...base,
  ...manuals.slice(0, Math.max(0, MAX_CHAT_SOURCES - base.length - attachments.length)),
  ...attachments,
];

const readId = (value: unknown): string | null =>
  typeof value === "string" && value.trim() && value.length <= 160 ? value.trim() : null;

const attachmentMention =
  /\b(?:adjunt\w*|(?:el|ese|este|aquel|los|estos) (?:archivos?|pdfs?|xlsx|excel|csv|ficheros?|documentos?))\b/i;

const encodeSse = (payload: InternalChatEvent): string => `data: ${JSON.stringify(payload)}\n\n`;

const isAbortError = (error: unknown, abortSignal: AbortSignal): boolean =>
  abortSignal.aborted ||
  (isRecord(error) && typeof error.name === "string" && error.name === "AbortError");

const toInternalError = (error: unknown): Extract<InternalChatEvent, { type: "error" }> => {
  if (
    isRecord(error) &&
    typeof error.code === "string" &&
    CHAT_ERROR_CODES.has(error.code) &&
    typeof error.message === "string" &&
    error.message.trim()
  ) {
    return { type: "error", errorCode: error.code, message: error.message };
  }
  return {
    type: "error",
    errorCode: "CHAT_INVALID_RESPONSE",
    message: "La respuesta del proveedor de chat no es válida.",
  };
};

export async function POST(request: Request) {
  const authSession = await getCurrentAuthContext();
  if (!authSession) {
    await deleteSessionCookie();
    return NextResponse.json({ ok: false, errorCode: "UNAUTHENTICATED" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errorCode: "INVALID_BODY" }, { status: 400 });
  }
  if (!isRecord(body)) {
    return NextResponse.json({ ok: false, errorCode: "INVALID_BODY" }, { status: 400 });
  }

  const companyId = readId(body.companyId);
  const conversationId = readId(body.conversationId);
  const assistantMessageId = readId(body.assistantMessageId);
  if (!companyId || !conversationId || !assistantMessageId) {
    return NextResponse.json({ ok: false, errorCode: "INVALID_BODY" }, { status: 400 });
  }

  const snapshot = await getWorkspaceScope(authSession.authContext);
  const activeAndAuthorized =
    snapshot.activeCompanyId === companyId &&
    snapshot.companies.some((company) => company.id === companyId);
  if (!activeAndAuthorized) {
    return NextResponse.json({ ok: false, errorCode: "COMPANY_MISMATCH" }, { status: 403 });
  }

  let conversation;
  try {
    conversation = await getWorkspaceRepository().getConversation(companyId, conversationId);
  } catch {
    return NextResponse.json({ ok: false, errorCode: "CONVERSATION_NOT_FOUND" }, { status: 404 });
  }

  const assistantMessage = conversation.messages.find(
    (message) => message.id === assistantMessageId,
  );
  if (!assistantMessage || assistantMessage.role !== "assistant") {
    return NextResponse.json(
      { ok: false, errorCode: "ASSISTANT_MESSAGE_NOT_FOUND" },
      { status: 404 },
    );
  }
  if (assistantMessage.status !== "running") {
    return NextResponse.json(
      { ok: false, errorCode: "ASSISTANT_MESSAGE_NOT_RUNNING" },
      { status: 409 },
    );
  }

  let branch;
  try {
    branch = getChatAncestors(conversation.messages, assistantMessageId);
  } catch (error) {
    if (error instanceof ChatHistoryError) {
      return NextResponse.json({ ok: false, errorCode: error.code }, { status: 400 });
    }
    throw error;
  }

  const { turn, publicHistory, pending: currentQuestion } = getPeopleNetBranch(branch);
  // La pregunta en curso siempre acompaña a la redacción, aunque el lenguaje
  // local la haya apartado del historial por considerarla operativa.
  const messages = toChatHistory(
    currentQuestion ? [...publicHistory, currentQuestion] : publicHistory,
  );
  const publicIds = new Set(publicHistory.map(({ id }) => id));
  const users = branch.filter(({ role }) => role === "user");
  let search = searchQuestion("");
  let usesFiles = false;
  for (const message of users) {
    if (!publicIds.has(message.id)) {
      search = searchQuestion("");
      usesFiles = false;
      continue;
    }
    const input = textContent(message.content);
    search = searchQuestion(input, search.isDocumental ? search.text : undefined);
    usesFiles =
      readChatAttachments(message.content).some(({ mimeType }) => !isChatImage(mimeType)) ||
      attachmentMention.test(input) ||
      (usesFiles && search.continuesTopic);
  }
  const availableFiles = attachmentRefsFromBranch(publicHistory).filter(
    ({ mimeType }) => !isChatImage(mimeType),
  );
  const latestContent = users.at(-1)?.content ?? "";
  const latestInput = textContent(latestContent);
  const latestText = latestInput.toLowerCase();
  const namedFiles = availableFiles.filter(({ name }) => latestText.includes(name.toLowerCase()));
  const selectedFileIds = new Set(
    [...namedFiles, ...readChatAttachments(latestContent)].map(({ id }) => id),
  );
  const documentRefs = namedFiles.length
    ? availableFiles.filter(({ id }) => selectedFileIds.has(id))
    : usesFiles
      ? availableFiles
      : [];
  const selectedImages = selectChatImages(branch, (input) => searchQuestion(input).continuesTopic);
  const refs = selectedImages.refs.length
    ? [
        ...new Map(
          [
            ...readChatAttachments(latestContent).filter(({ mimeType }) => !isChatImage(mimeType)),
            ...documentRefs,
          ].map((file) => [file.id, file]),
        ).values(),
      ]
    : documentRefs;

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const imageNotices: string[] = [];
      const send = (event: InternalChatEvent): boolean => {
        if (request.signal.aborted || controller.desiredSize === null) return false;
        try {
          const payload: InternalChatEvent =
            event.type === "content" && imageNotices.length
              ? {
                  type: "content",
                  content: [
                    { type: "text", text: `${imageNotices.join(" ")}\n\n${event.content[0].text}` },
                  ],
                }
              : event;
          controller.enqueue(encoder.encode(encodeSse(payload)));
          return true;
        } catch {
          return false;
        }
      };

      try {
        let chatProvider: ChatProvider | undefined;
        // El modelo decide el turno: puede leer PeopleNet, consultar los
        // manuales, combinar ambos o devolver GENERAL. Solo las peticiones de
        // credenciales se resuelven sin consultarle.
        const localOnly = turn.kind === "unavailable";
        const visuals = await loadChatImages(
          companyId,
          conversationId,
          localOnly ? [] : selectedImages.refs,
          request.signal,
        );
        if (visuals.unavailable.length)
          imageNotices.push(
            `No se pudieron leer estas imágenes: ${visuals.unavailable.join(", ")}.`,
          );
        if (selectedImages.omitted && !localOnly)
          imageNotices.push("Se incluyeron hasta tres imágenes en esta consulta.");
        const vision = createChatVision(
          visuals,
          !localOnly && selectedImages.refs.length > 0,
          request.signal,
          imageNotices,
        );
        let manualsMissing = false;
        let legacySources: ChatSource[] = [];
        let fileContext: ReturnType<typeof loadChatAttachmentContext> | undefined;
        const loadFiles = () =>
          (fileContext ??= loadChatAttachmentContext(
            companyId,
            conversationId,
            refs,
            request.signal,
          ));
        const imageUnavailable = () =>
          send({
            type: "error",
            errorCode: "CHAT_IMAGE_UNAVAILABLE",
            message: "No se pudieron analizar las imágenes. Puedes volver a generar la respuesta.",
          });
        const publishSources = async (sources: ChatSource[]) => {
          if (request.signal.aborted) return false;
          if (!sources.length) return true;
          if (
            !(await getWorkspaceRepository().setMessageSources(
              companyId,
              conversationId,
              assistantMessageId,
              sources,
            ))
          )
            return false;
          return send({ type: "sources", sources });
        };
        const tableLookup =
          !refs.length && !selectedImages.refs.length && turn.kind === "general"
            ? parseTableLookup(latestInput)
            : null;
        const publishTableAnswer = async (
          evidence: ManualEvidence[],
          sources: ChatSource[] = [],
        ) => {
          const draft = exactTableAnswer(tableLookup, evidence);
          if (!draft) return false;
          if (
            await publishSources(sourcesWithManuals(sources, citedSources(draft, evidence), []))
          ) {
            send({ type: "content", content: [{ type: "text", text: shownAnswer(draft, true) }] });
          }
          return true;
        };
        // Cuando el planificador llega a decidir, su veredicto manda: el
        // lenguaje de consulta local solo gobierna el turno si no hubo
        // herramientas con las que consultarle.
        let planned = false;
        if (!localOnly && latestInput.trim()) {
          chatProvider = getChatProvider();
          const tools = chatProvider.getPeopleNetTools?.();
          if (tools) {
            const repository = getWorkspaceRepository();
            const assertScope = async () => {
              request.signal.throwIfAborted();
              const current = await getCurrentAuthContext();
              if (
                !current ||
                current.sessionId !== authSession.sessionId ||
                current.authContext.mode !== authSession.authContext.mode ||
                current.authContext.username !== authSession.authContext.username
              )
                throw new PeopleNetScopeError();
              const active = await getWorkspaceScope(current.authContext);
              if (
                active.activeCompanyId !== companyId ||
                !active.companies.some(({ id }) => id === companyId)
              )
                throw new PeopleNetScopeError();
            };
            await assertScope();
            const previous: RunRecipe[] = [];
            const marked = branch
              .filter(
                (message) =>
                  message.role === "assistant" &&
                  message.status === "complete" &&
                  readChatSources(message.content).some(
                    ({ kind }) => kind === "peoplenet-call" || kind === "peoplenet-context",
                  ),
              )
              .slice(-3);
            for (const message of marked) {
              const ciphertext = repository.getPeopleNetRecipe(
                companyId,
                conversationId,
                message.id,
              );
              if (!ciphertext) continue;
              const saved = await openPeopleNetRecipe(
                ciphertext,
                recipeScope(authSession, companyId, conversationId, message.id),
              );
              if (saved) previous.push(saved);
            }
            const last = previous.at(-1);
            const continuesPeopleNet =
              turn.kind !== "general" ||
              search.continuesTopic ||
              /^\p{Lu}[\p{L}'-]+(?: \p{Lu}[\p{L}'-]+){1,3}[.!]?$/u.test(latestInput.trim());
            const pending =
              continuesPeopleNet && last?.needsInput && branch.at(-2)?.id === last.messageId
                ? users.find(({ id }) => id === branch.at(-2)?.parentMessageId)
                : undefined;
            const previousQuestion = users.at(-2);
            planned = true;
            const plannerFiles =
              visuals.images.length && refs.length ? await loadFiles() : undefined;
            const outcome = await runPeopleNetTools({
              auth: authSession,
              companyId,
              signal: request.signal,
              assertScope,
              provider: vision.withTools(tools),
              input: latestInput,
              previous,
              pendingQuestion: pending ? textContent(pending.content) : undefined,
              previousQuestion:
                previousQuestion && publicIds.has(previousQuestion.id)
                  ? textContent(previousQuestion.content)
                  : undefined,
              attachments: refs.map(({ name }) => name),
              attachmentText: plannerFiles?.items.length
                ? buildChatContext([], plannerFiles.items, plannerFiles.omitted)
                : undefined,
              images: visuals.images,
              onOperational: async () => {
                await assertScope();
                if (
                  !(await repository.setMessageSources(
                    companyId,
                    conversationId,
                    assistantMessageId,
                    [{ kind: "peoplenet-context", id: "peoplenet", name: "PeopleNet" }],
                  ))
                )
                  throw new PeopleNetScopeError();
              },
            });
            manualsMissing = outcome.kind === "fallback" && Boolean(outcome.manualsMissing);
            if (manualsMissing && !refs.length && !visuals.images.length) {
              // El modelo quiso respaldarse en los manuales y no hay nada que
              // los respalde: se responde la abstención en lugar de dejar que
              // complete el hueco con conocimiento propio.
              if (selectedImages.refs.length) imageUnavailable();
              else send({ type: "content", content: [{ type: "text", text: NO_ANSWER_SENTENCE }] });
              return;
            }
            if (outcome.kind === "operational") {
              await assertScope();
              if (outcome.calls.length || (outcome.operational && outcome.needsInput)) {
                const ciphertext = await sealPeopleNetRecipe(
                  recipeScope(authSession, companyId, conversationId, assistantMessageId),
                  {
                    calls: outcome.calls,
                    dependencies: outcome.dependencies,
                    needsInput: outcome.needsInput,
                  },
                );
                await assertScope();
                if (
                  !(await repository.setMessageSources(
                    companyId,
                    conversationId,
                    assistantMessageId,
                    outcome.sources,
                    { ciphertext, generationId: assistantMessage.generationId ?? null },
                  ))
                )
                  return;
                if (!send({ type: "sources", sources: outcome.sources })) return;
              }
              // Sin datos ni pasajes el turno es una aclaración o un aviso: su
              // texto ya está redactado en servidor.
              if (!outcome.data.length && !outcome.evidence.length) {
                if (
                  vision.sources.length &&
                  !(await publishSources([...outcome.sources, ...vision.sources]))
                )
                  return;
                send({ type: "content", content: [{ type: "text", text: outcome.text }] });
                return;
              }
              if (
                !outcome.data.length &&
                !outcome.needsInput &&
                (await publishTableAnswer(outcome.evidence, outcome.sources))
              )
                return;
              const files = await loadFiles();
              request.signal.throwIfAborted();
              if (files.sources.length) {
                if (
                  !(await repository.setMessageSources(
                    companyId,
                    conversationId,
                    assistantMessageId,
                    [...outcome.sources, ...files.sources],
                  ))
                )
                  return;
                if (!send({ type: "sources", sources: [...outcome.sources, ...files.sources] }))
                  return;
              }
              const providerMessages: ChatMessage[] = [
                {
                  role: "system",
                  content: buildAnswerSystemMessage({
                    hasData: outcome.data.length > 0,
                    hasManuals: outcome.evidence.length > 0,
                    hasAttachments: files.items.length > 0,
                    incomplete: outcome.needsInput,
                  }),
                },
                ...messages,
              ];
              providerMessages.splice(Math.max(1, providerMessages.length - 1), 0, {
                role: "user",
                content: buildAnswerContext(
                  outcome.data,
                  outcome.evidence.map((hit) => ({
                    title: hit.title,
                    page: hit.page,
                    section: redact(hit.section),
                    release: hit.release,
                    kind: hit.kind,
                    publicSource: hit.publicSource,
                    territory: hit.country,
                    text: redact(hit.text),
                  })),
                  files.items,
                  files.omitted,
                ),
              });
              // Un turno puramente documental conserva la exigencia de cita:
              // sin un pasaje válido detrás, la respuesta no se publica. En
              // cuanto hay lecturas de PeopleNet la respuesta contiene datos
              // que no están en los manuales y no puede recortarse por citas.
              const strict = () =>
                outcome.evidence.length > 0 &&
                outcome.data.length === 0 &&
                !files.items.length &&
                !vision.rendered;
              let written = "";
              let shown = "";
              try {
                for await (const delta of vision.stream(chatProvider, providerMessages, true)) {
                  if (request.signal.aborted) return;
                  written += delta;
                  const next = strict()
                    ? groundedAnswer(written, outcome.evidence, true, false)
                    : shownAnswer(written, false);
                  if (next === shown) continue;
                  shown = next;
                  if (!send({ type: "content", content: [{ type: "text", text: shown }] })) return;
                }
              } catch (error) {
                // La lectura ya está resuelta y publicada: un fallo al
                // redactar no invalida el turno, se entrega el texto del
                // servidor y el usuario conserva sus tarjetas.
                if (request.signal.aborted) throw error;
                console.error("[chat] la redacción del turno operativo falló");
                written = "";
                shown = "";
              }
              const finished = (
                strict()
                  ? groundedAnswer(written, outcome.evidence, true, true)
                  : shownAnswer(written, true)
              ).trimEnd();
              const answer = finished.trim() ? finished : outcome.text;
              if (!answer.trim()) {
                // No hubo redacción ni texto del servidor: el turno queda como
                // fallido para que el usuario pueda regenerarlo, con las
                // tarjetas ya publicadas.
                send({
                  type: "error",
                  errorCode: "CHAT_INVALID_RESPONSE",
                  message: "No se pudo redactar la respuesta. Puedes volver a generarla.",
                });
                return;
              }
              const cited = citedSources(written, outcome.evidence);
              if (cited.length || vision.sources.length) {
                const sources = sourcesWithManuals(outcome.sources, cited, [
                  ...files.sources,
                  ...vision.sources,
                ]);
                if (!(await publishSources(sources))) return;
              }
              if (answer !== shown)
                send({ type: "content", content: [{ type: "text", text: answer }] });
              return;
            }
          }
        }
        // Si el modelo ignoró las herramientas, la consulta local sigue
        // disponible. Las aclaraciones del lenguaje local, en cambio, no
        // contradicen a un planificador que ya decidió conversar.
        if (turn.kind !== "general" && (!planned || turn.kind === "query")) {
          if (turn.kind === "query") {
            if (turn.query.action === "payroll.consult" && !turn.query.person) {
              send({
                type: "content",
                content: [
                  {
                    type: "text",
                    text: "¿De quién quieres consultar la nómina? Indica la matrícula, el nombre o si se trata de ti.",
                  },
                ],
              });
              return;
            }
            const sources: ChatSource[] = [
              { kind: "peoplenet", id: turn.query.action, name: "PeopleNet" },
            ];
            if (
              request.signal.aborted ||
              !(await getWorkspaceRepository().setMessageSources(
                companyId,
                conversationId,
                assistantMessageId,
                sources,
              ))
            )
              return;
            if (!send({ type: "sources", sources })) return;
            legacySources = sources;
          }
          const canUseVision =
            turn.kind === "query" &&
            selectedImages.refs.length &&
            (chatProvider ??= getChatProvider()).getStatus().configured;
          if (canUseVision) {
            imageNotices.push("La consulta de PeopleNet está disponible en la tarjeta.");
          } else {
            if (turn.kind === "query" && selectedImages.refs.length && !visuals.unavailable.length)
              imageNotices.push("El análisis de las imágenes quedó pendiente.");
            send({
              type: "content",
              content: [
                {
                  type: "text",
                  text:
                    turn.kind === "unavailable"
                      ? NO_ANSWER_SENTENCE
                      : turn.kind === "clarify"
                        ? turn.text
                        : // La consulta local responde cuando el modelo no está
                          // disponible para redactar: el usuario debe saber que
                          // la lectura sí se ha hecho y dónde está.
                          "He ejecutado la consulta en PeopleNet. Tienes el resultado en la tarjeta.",
                },
              ],
            });
            return;
          }
        }
        if (tableLookup) {
          const report = await retrieveManuals(search.question, {
            coleccion: "peoplenet",
            lexicalOnly: true,
            signal: request.signal,
          }).catch((error: unknown) => {
            if (request.signal.aborted) throw error;
            console.error("[rag] no se pudo consultar la tabla del manual");
            return null;
          });
          if (report && (await publishTableAnswer(report.evidence, legacySources))) return;
        }
        chatProvider ??= getChatProvider();
        if (!chatProvider.getStatus().configured) {
          send({
            type: "error",
            errorCode: "CHAT_CONFIG_UNAVAILABLE",
            message: "IA no configurada. Puedes seguir consultando datos de PeopleNet.",
          });
          return;
        }
        if (
          search.isDocumental &&
          search.needsLiveData &&
          !refs.length &&
          !selectedImages.refs.length
        ) {
          send({ type: "content", content: [{ type: "text", text: NO_ANSWER_SENTENCE }] });
          return;
        }
        const root = search.isDocumental ? knowledgeRoot() : null;
        const generation = root && (await readPointer(root, "active"));
        if (root && generation) {
          const [report, attachments] = await Promise.all([
            retrieveManuals(search.text, { root, generation, signal: request.signal }).catch(
              (error: unknown) => {
                if (request.signal.aborted) throw error;
                console.error("[rag] índice publicado no disponible para la consulta");
                return null;
              },
            ),
            loadFiles(),
          ]);
          request.signal.throwIfAborted();
          const evidence = report?.evidence ?? [];
          if (
            !evidence.length &&
            !attachments.items.length &&
            !refs.length &&
            !visuals.images.length &&
            !legacySources.length
          ) {
            if (selectedImages.refs.length) imageUnavailable();
            else send({ type: "content", content: [{ type: "text", text: NO_ANSWER_SENTENCE }] });
            return;
          }
          if (attachments.sources.length) {
            if (
              !(await getWorkspaceRepository().setMessageSources(
                companyId,
                conversationId,
                assistantMessageId,
                [...legacySources, ...attachments.sources],
              ))
            )
              return;
            if (!send({ type: "sources", sources: [...legacySources, ...attachments.sources] }))
              return;
          }
          const providerMessages: ChatMessage[] = [
            { role: "system", content: manualSystem(evidence, attachments.items.length > 0) },
            ...messages,
          ];
          if (evidence.length || refs.length) {
            providerMessages.splice(Math.max(1, providerMessages.length - 1), 0, {
              role: "user",
              content: manualContext(evidence, attachments.items, attachments.omitted),
            });
          }
          let accumulated = "";
          let shown = "";
          const strict = () => evidence.length > 0 && !refs.length && !vision.rendered;
          for await (const delta of vision.stream(
            chatProvider,
            providerMessages,
            Boolean(evidence.length || attachments.items.length || legacySources.length),
          )) {
            if (request.signal.aborted) return;
            accumulated += delta;
            const nextText = groundedAnswer(accumulated, evidence, strict(), false);
            if (nextText === shown) continue;
            shown = nextText;
            if (!send({ type: "content", content: [{ type: "text", text: shown }] })) return;
          }
          const validated = citedSources(accumulated, evidence);
          if (validated.length || vision.sources.length) {
            const sources = sourcesWithManuals(legacySources, validated, [
              ...attachments.sources,
              ...vision.sources,
            ]);
            if (!(await publishSources(sources))) return;
          }
          const finished = groundedAnswer(accumulated, evidence, strict(), true).trimEnd();
          if (finished !== shown)
            send({ type: "content", content: [{ type: "text", text: finished }] });
          return;
        }
        const [retrieved, attachments] = await Promise.all([
          search.isDocumental
            ? retrieveRelevantChunks(search.text, { signal: request.signal }).catch(
                (error: unknown) => {
                  if (request.signal.aborted) throw error;
                  console.error("[knowledge] error durante la recuperación");
                  return [];
                },
              )
            : Promise.resolve([]),
          loadFiles(),
        ]);
        request.signal.throwIfAborted();

        const chunks = retrieved.slice(0, 6);
        const manualSources = new Map<string, ChatSource>();
        for (const chunk of chunks) {
          manualSources.set(`${chunk.documentId}:${chunk.page}`, {
            kind: "manual",
            id: chunk.documentId,
            name: chunk.documentName.split("/").at(-1) ?? chunk.documentName,
            page: chunk.page,
            version: chunk.documentVersion ?? 1,
          });
        }
        const sources = [...legacySources, ...manualSources.values(), ...attachments.sources];
        if (selectedImages.refs.length && !visuals.images.length && !sources.length) {
          imageUnavailable();
          return;
        }
        const systemMessage: ChatMessage = {
          role: "system",
          content:
            search.isDocumental || manualsMissing
              ? buildRagSystemMessage({
                  hasManuals: chunks.length > 0,
                  hasAttachments: attachments.items.length > 0,
                })
              : buildGeneralSystemMessage(refs.length > 0),
        };
        const providerMessages: ChatMessage[] = [systemMessage, ...messages];
        if (chunks.length || refs.length) {
          providerMessages.splice(Math.max(1, providerMessages.length - 1), 0, {
            role: "user",
            content: buildChatContext(chunks, attachments.items, attachments.omitted),
          });
        }
        if (sources.length) {
          if (
            !(await getWorkspaceRepository().setMessageSources(
              companyId,
              conversationId,
              assistantMessageId,
              sources,
            ))
          )
            return;
          if (!send({ type: "sources", sources })) return;
        }
        let accumulated = "";
        for await (const delta of vision.stream(
          chatProvider,
          providerMessages,
          Boolean(sources.length),
        )) {
          if (request.signal.aborted) return;
          accumulated += delta;
          if (!send({ type: "content", content: [{ type: "text", text: accumulated }] })) return;
        }
        if (vision.sources.length) await publishSources([...sources, ...vision.sources]);
      } catch (error) {
        if (!isAbortError(error, request.signal)) {
          if (error instanceof PeopleNetScopeError) {
            send({
              type: "error",
              errorCode: "COMPANY_MISMATCH",
              message: "La consulta ya no pertenece a la sociedad activa.",
            });
            return;
          }
          const mapped = toInternalError(error);
          console.error(
            `[chat] provider streaming failed ${error instanceof Error ? error.name : "unknown"}/${mapped.errorCode}`,
          );
          send(mapped);
        }
      } finally {
        if (controller.desiredSize !== null) controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
