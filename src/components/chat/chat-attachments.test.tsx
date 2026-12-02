/** @vitest-environment jsdom */

import {
  AssistantRuntimeProvider,
  useExternalStoreRuntime,
  type ThreadMessage,
} from "@assistant-ui/react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { Thread } from "@/components/assistant-ui/thread";
import {
  createChatAttachmentAdapter,
  getRuntimeAttachments,
} from "@/lib/chat/chat-attachment-adapter";
import { withChatAttachments } from "@/lib/chat/chat-data";
import { toThreadMessage } from "@/lib/chat/to-thread-message";

vi.mock("@/components/assistant-ui/markdown-text", () => ({ MarkdownText: () => null }));

const scope = { companyId: "company", conversationId: "chat" };
const adapter = createChatAttachmentAdapter(scope.companyId, scope.conversationId);
const onNew = vi.fn();
const onEdit = vi.fn();

function TestThread({ messages }: { messages: ThreadMessage[] }) {
  const runtime = useExternalStoreRuntime({
    messages,
    adapters: { attachments: adapter },
    onNew,
    onEdit,
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread chatStatus={{ configured: true, model: "demo" }} />
    </AssistantRuntimeProvider>
  );
}

beforeEach(() => {
  Object.defineProperty(Element.prototype, "scrollTo", { configurable: true, value: vi.fn() });
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  onNew.mockClear();
  onEdit.mockClear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("acepta imágenes y documentos con el mismo clip, arrastre y portapapeles", async () => {
  const objectUrl = vi.fn(() => "blob:http://localhost/captura");
  vi.stubGlobal(
    "URL",
    Object.assign(class extends URL {}, { createObjectURL: objectUrl, revokeObjectURL: vi.fn() }),
  );
  const fetch = vi.fn(async (target: string, init?: RequestInit) => {
    const id = new URL(target, window.location.href).searchParams.get("id");
    const file = init?.body instanceof FormData ? init.body.get("file") : null;
    if (!(file instanceof File)) return new Response(null, { status: 204 });
    return Response.json(
      { id, name: file.name, mimeType: file.type, sizeBytes: file.size },
      { status: 201 },
    );
  });
  vi.stubGlobal("fetch", fetch);
  const { container } = render(<TestThread messages={[]} />);
  const input = screen.getByRole("textbox", { name: "Mensaje" });
  const clip = screen.getByRole("button", { name: "Adjuntar archivo" });
  fireEvent.click(clip);
  const picker = document.querySelector<HTMLInputElement>('input[type="file"]');
  if (!picker) throw new Error("Falta el selector de archivos.");
  expect(picker.accept).toContain(".png");
  expect(picker.accept).toContain(".xlsx");
  const image = (name: string) => new File(["capture"], name, { type: "image/png" });
  fireEvent.change(picker, { target: { files: [image("clip.png")] } });
  fireEvent.drop(input, {
    dataTransfer: { files: [new File(["nota"], "nota.txt", { type: "text/plain" })] },
  });
  fireEvent.paste(input, { clipboardData: { files: [image("pegada.png")] } });
  const pasted = await screen.findByRole("button", { name: "Ampliar pegada.png" });
  const picked = screen.getByRole("button", { name: "Ampliar clip.png" });
  expect(screen.getByText("nota.txt")).toBeTruthy();
  expect(container.querySelectorAll('img[src="blob:http://localhost/captura"]')).toHaveLength(2);
  const gallery = screen.getByRole("list", { name: "Imágenes adjuntas" });
  expect(gallery.parentElement).not.toBe(input.parentElement);
  expect(gallery.nextElementSibling).toBe(input.parentElement);
  fireEvent.click(pasted);
  expect(await screen.findByRole("dialog", { name: "pegada.png" })).toBeTruthy();
  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(await screen.findByRole("dialog", { name: "clip.png" })).toBeTruthy();
  fireEvent.keyDown(window, { key: "Escape" });
  await waitFor(() => expect(document.activeElement).toBe(pasted));
  fireEvent.click(screen.getByRole("button", { name: "Quitar pegada.png" }));
  await waitFor(() =>
    expect(screen.queryByRole("button", { name: "Ampliar pegada.png" })).toBeNull(),
  );
  expect(fetch.mock.calls.some(([, init]) => init?.method === "DELETE")).toBe(true);
  expect(picked.isConnected).toBe(true);
  fireEvent.change(input, { target: { value: "Revisa los adjuntos" } });
  const send = screen.getByRole<HTMLButtonElement>("button", { name: "Enviar mensaje" });
  await waitFor(() => expect(send.disabled).toBe(false));
  fireEvent.click(send);
  await waitFor(() => expect(onNew).toHaveBeenCalledTimes(1));
  const sent = getRuntimeAttachments(onNew.mock.calls[0][0].attachments);
  expect(sent.map(({ name }) => name)).toEqual(["clip.png", "nota.txt"]);
  const pendingMessage = {
    id: "pending",
    role: "user" as const,
    status: "complete" as const,
    createdAt: "2026-11-30T12:00:00Z",
    content: withChatAttachments("Revisa los adjuntos", sent),
  };
  const pendingScope = { ...scope, pendingImage: adapter.pendingImage };
  const local = toThreadMessage(pendingMessage, pendingScope);
  expect(local.role === "user" && local.attachments?.[0]?.file).toBeInstanceOf(File);
  expect(
    local.role === "user" && local.attachments?.[0]?.content.some(({ type }) => type === "image"),
  ).toBe(false);
  adapter.release(sent.map(({ id }) => id));
  const saved = toThreadMessage(pendingMessage, pendingScope);
  expect(saved.role === "user" && saved.attachments?.[0]?.file).toBeUndefined();
  expect(
    saved.role === "user" && saved.attachments?.[0]?.content.some(({ type }) => type === "image"),
  ).toBe(true);
});

const fakeImage = (name: string) => ({
  id: crypto.randomUUID(),
  name,
  mimeType: "image/png",
  sizeBytes: 123,
});
const userMessage = (id: string, images: ReturnType<typeof fakeImage>[]) =>
  toThreadMessage(
    {
      id,
      role: "user",
      status: "complete",
      createdAt: "2026-11-30T12:00:00Z",
      content: withChatAttachments("Revisa la captura", images),
    },
    scope,
  );

it("amplía una imagen hidratada y recorre solo las tres imágenes de su mensaje", async () => {
  const [first, middle, last] = [
    fakeImage("primera.png"),
    fakeImage("segunda.png"),
    fakeImage("tercera.png"),
  ];
  render(
    <TestThread
      messages={[
        userMessage("one", [first, middle, last]),
        userMessage("two", [fakeImage("otra.png")]),
      ]}
    />,
  );
  const secondTile = screen.getByRole("button", { name: "Ampliar segunda.png" });
  expect(secondTile.querySelector("img")?.getAttribute("src")).toBe(
    `/api/chat/attachments?companyId=company&conversationId=chat&id=${middle.id}&preview=1`,
  );
  expect(screen.queryByRole("button", { name: /Quitar .*\.png/ })).toBeNull();
  fireEvent.click(secondTile);
  const dialog = await screen.findByRole("dialog", { name: "segunda.png" });
  expect(within(dialog).getByText("2 de 3")).toBeTruthy();
  fireEvent.click(within(dialog).getByRole("button", { name: "Imagen siguiente" }));
  expect(screen.getByRole("dialog", { name: "tercera.png" })).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Imagen siguiente" }).disabled).toBe(
    true,
  );
  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(screen.getByRole("dialog", { name: "tercera.png" })).toBeTruthy();
  fireEvent.keyDown(window, { key: "ArrowLeft" });
  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(screen.getByRole("dialog", { name: "primera.png" })).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Imagen anterior" }).disabled).toBe(
    true,
  );
  fireEvent.click(screen.getByRole("button", { name: "Cerrar ventana" }));
  await waitFor(() => expect(document.activeElement).toBe(secondTile));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  fireEvent.click(screen.getByRole("button", { name: "Ampliar otra.png" }));
  const single = await screen.findByRole("dialog", { name: "otra.png" });
  expect(within(single).queryByRole("button", { name: "Imagen anterior" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Dismiss modal" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("permite quitar una imagen al editar sin borrar la del mensaje original", async () => {
  const keep = fakeImage("queda.png");
  const remove = fakeImage("quitar.png");
  const original = userMessage("original", [keep, remove]);
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  render(<TestThread messages={[original]} />);
  fireEvent.click(screen.getByRole("button", { name: "Editar mensaje" }));
  fireEvent.click(await screen.findByRole("button", { name: "Quitar quitar.png" }));
  await waitFor(() =>
    expect(screen.queryByRole("button", { name: "Ampliar quitar.png" })).toBeNull(),
  );
  fireEvent.click(screen.getByRole("button", { name: "Actualizar" }));
  await waitFor(() => expect(onEdit).toHaveBeenCalledTimes(1));
  expect(getRuntimeAttachments(onEdit.mock.calls[0][0].attachments).map(({ id }) => id)).toEqual([
    keep.id,
  ]);
  expect(original.role === "user" && original.attachments?.map(({ id }) => id)).toEqual([
    keep.id,
    remove.id,
  ]);
  expect(fetch).not.toHaveBeenCalled();
});
