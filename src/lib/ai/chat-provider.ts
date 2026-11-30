import "server-only";

/**
 * Provider-agnostic chat abstraction. Nothing outside src/lib/ai and
 * src/lib/chat/global-chat-client.ts should talk to a generation API
 * directly — callers ask getChatProvider() for the configured
 * implementation instead.
 */

export type ChatRole = "system" | "user" | "assistant";

export type ChatVisionImage = { name: string; url: string };
export type ChatUserContentPart =
  | { type: "text"; text: string }
  | { type: "image_url"; image_url: { url: string } };

export type ChatMessage =
  | { role: ChatRole; content: string }
  | { role: "user"; content: readonly ChatUserContentPart[] };

export type ChatStatus = {
  configured: boolean;
  model: string | null;
};

export type ChatToolDefinition = {
  type: "function";
  function: { name: string; description: string; parameters: Record<string, unknown> };
};

export type ChatToolCall = {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
  extra_content?: { google: { thought_signature: string } };
};

export type ChatToolTurn = {
  role: "assistant";
  content: string | null;
  tool_calls?: ChatToolCall[];
};
export type ChatToolMessage =
  | ChatMessage
  | ChatToolTurn
  | {
      role: "tool";
      tool_call_id: string;
      content: string;
    };

export type ChatTools = {
  complete: (options: {
    messages: readonly ChatToolMessage[];
    tools: readonly ChatToolDefinition[];
    abortSignal: AbortSignal;
  }) => Promise<ChatToolTurn>;
};

export interface ChatProvider {
  readonly name: string;
  streamResponse(options: {
    messages: readonly ChatMessage[];
    abortSignal?: AbortSignal;
  }): AsyncGenerator<string>;
  getStatus(): ChatStatus;
  getPeopleNetTools?(): ChatTools | undefined;
}
