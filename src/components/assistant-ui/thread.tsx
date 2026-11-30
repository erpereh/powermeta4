"use client";

import { useRef, useState, type FC, type RefObject } from "react";
import {
  ActionBarMorePrimitive,
  ActionBarPrimitive,
  AuiIf,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  type AssistantState,
  useAuiEvent,
  useAuiState,
} from "@assistant-ui/react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MoreHorizontal,
  Paperclip,
  Pencil,
  RefreshCw,
  Square,
} from "lucide-react";

import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import {
  USER_MESSAGE_BUBBLE_CLASS,
  USER_MESSAGE_ROOT_CLASS,
} from "@/components/assistant-ui/user-message-layout";
import { PowermetaLogo } from "@/components/branding/powermeta-logo";
import { ErpRecommendations } from "@/components/chat/erp-recommendations";
import {
  ChatAttachmentList,
  ComposerChatImages,
  SentChatAttachments,
  SentChatImages,
} from "@/components/chat/chat-attachments";
import { ATTACHMENT_FORMATS_LABEL } from "@/lib/chat/chat-data";
import { PeopleNetCard } from "@/components/chat/peoplenet-card";
import { Badge, Button, MessageBubble, MessageBubbleContent, Loader } from "@/components/system";
import { getChatStatusLabel, type ChatStatus } from "@/lib/chat/chat-status";
import { cn } from "@/lib/utils";

type ThreadProps = {
  chatStatus: ChatStatus;
};

const isNewChatView = (state: AssistantState) =>
  state.thread.messages.length === 0 && (!state.thread.isLoading || state.threads.isLoading);

export function Thread({ chatStatus }: ThreadProps) {
  const composerInputRef = useRef<HTMLTextAreaElement>(null);
  const isEmpty = useAuiState(isNewChatView);

  return (
    <ThreadPrimitive.Root
      className="aui-root aui-thread-root flex h-full min-h-0 flex-col bg-background"
      style={{
        ["--thread-max-width" as string]: "44rem",
        ["--composer-radius" as string]: "1rem",
        ["--composer-padding" as string]: "10px",
      }}
    >
      <ThreadPrimitive.Viewport
        turnAnchor="top"
        data-slot="aui_thread-viewport"
        className="relative flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto scroll-smooth"
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-(--thread-max-width) flex-1 flex-col px-3 pt-3 sm:px-4 sm:pt-4",
            isEmpty && "pt-[clamp(1.5rem,13svh,9rem)] sm:pt-[clamp(2rem,18svh,10rem)]",
          )}
        >
          <AuiIf condition={isNewChatView}>
            <ThreadWelcome />
          </AuiIf>

          <div data-slot="aui_message-group" className="mb-12 flex flex-col gap-y-5 empty:hidden">
            <ThreadPrimitive.Messages>{() => <ThreadMessage />}</ThreadPrimitive.Messages>
          </div>

          <ThreadPrimitive.ViewportFooter
            className={cn(
              "aui-thread-viewport-footer flex flex-col gap-3 overflow-visible bg-background pb-3 md:pb-5",
              !isEmpty && "sticky bottom-0 mt-auto rounded-(--composer-radius)",
            )}
          >
            <ThreadScrollToBottom />
            <Composer inputRef={composerInputRef} chatStatus={chatStatus} />
            <AuiIf condition={(state) => isNewChatView(state) && state.composer.isEmpty}>
              <ThreadSuggestions inputRef={composerInputRef} />
            </AuiIf>
          </ThreadPrimitive.ViewportFooter>
        </div>
      </ThreadPrimitive.Viewport>
    </ThreadPrimitive.Root>
  );
}

const ThreadWelcome: FC = () => (
  <div className="mb-6 flex items-center justify-center gap-2.5 px-3 text-center">
    <PowermetaLogo compact markClassName="size-7" />
    <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
      ¿En qué puedo ayudarte hoy?
    </h1>
  </div>
);

type ThreadSuggestionsProps = {
  inputRef: RefObject<HTMLTextAreaElement | null>;
};

const ThreadSuggestions: FC<ThreadSuggestionsProps> = ({ inputRef }) => (
  <div className="max-h-[min(32svh,14rem)] w-full overflow-y-auto overscroll-contain px-1 pb-1 pt-1">
    <ErpRecommendations inputRef={inputRef} />
  </div>
);

const ThreadScrollToBottom: FC = () => (
  <ThreadPrimitive.ScrollToBottom asChild>
    <TooltipIconButton
      tooltip="Ir al final"
      variant="outline"
      className="absolute -top-10 self-center disabled:invisible"
      aria-label="Ir al final de la conversación"
    >
      <ArrowDown className="size-4" />
    </TooltipIconButton>
  </ThreadPrimitive.ScrollToBottom>
);

const ThreadMessage: FC = () => {
  const role = useAuiState((state) => state.message.role);
  const isEditing = useAuiState((state) => state.message.composer.isEditing);

  if (isEditing) return <EditComposer />;
  if (role === "user") return <UserMessage />;
  return <AssistantMessage />;
};

type ComposerProps = ThreadProps & {
  inputRef: RefObject<HTMLTextAreaElement | null>;
};

const Composer = ({ inputRef, chatStatus }: ComposerProps) => {
  const statusLabel = getChatStatusLabel(chatStatus);
  const running = useAuiState((state) => state.thread.isRunning);
  const blockedByAttachment = useAuiState((state) =>
    state.composer.attachments.some(
      ({ status }) => status.type === "running" || status.type === "incomplete",
    ),
  );
  const [attachmentError, setAttachmentError] = useState("");
  useAuiEvent("composer.attachmentAddError", ({ reason, message, attachmentId }) => {
    if (attachmentId) return;
    setAttachmentError(reason === "not-accepted" ? `Usa ${ATTACHMENT_FORMATS_LABEL}.` : message);
  });
  useAuiEvent("composer.send", () => setAttachmentError(""));
  return (
    <ComposerPrimitive.Root
      className="relative flex w-full flex-col"
      onSubmit={(event) => {
        if (blockedByAttachment) event.preventDefault();
      }}
    >
      <ComposerPrimitive.AttachmentDropzone
        disabled={running}
        onDropCapture={(event) => {
          if (running) event.preventDefault();
          else setAttachmentError("");
        }}
        className="group/dropzone flex w-full flex-col gap-2"
      >
        <ComposerChatImages />
        <div className="flex w-full flex-col gap-2 rounded-(--composer-radius) border border-border bg-card p-(--composer-padding) shadow-md group-data-[dragging=true]/dropzone:border-muted-foreground">
          <ChatAttachmentList />
          <ComposerPrimitive.Input
            ref={inputRef}
            placeholder="Escribe un mensaje..."
            className="max-h-32 min-h-10 w-full resize-none rounded-lg bg-transparent px-2 py-1 text-sm leading-6 outline-none placeholder:text-muted-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-muted-foreground/50 sm:text-base"
            rows={1}
            autoFocus
            enterKeyHint="send"
            aria-label="Mensaje"
            unstable_insertNewlineOnTouchEnter
            onKeyDown={(event) => {
              if (
                blockedByAttachment &&
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
              }
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <ComposerPrimitive.AddAttachment asChild>
                <TooltipIconButton
                  tooltip="Adjuntar archivo"
                  type="button"
                  variant="ghost"
                  disabled={running}
                  onClick={() => setAttachmentError("")}
                >
                  <Paperclip className="size-4" />
                </TooltipIconButton>
              </ComposerPrimitive.AddAttachment>
              {statusLabel ? (
                <p className="truncate px-1.5 text-xs text-muted-foreground" role="status">
                  {statusLabel} · Consultas de PeopleNet disponibles
                </p>
              ) : null}
            </div>
            <div className="flex items-center gap-1.5">
              <AuiIf condition={(state) => !state.thread.isRunning}>
                <ComposerPrimitive.Send asChild>
                  <TooltipIconButton
                    tooltip="Enviar mensaje"
                    type="button"
                    variant="primary"
                    aria-label="Enviar mensaje"
                    disabled={blockedByAttachment}
                  >
                    <ArrowUp className="size-4" />
                  </TooltipIconButton>
                </ComposerPrimitive.Send>
              </AuiIf>
              <AuiIf condition={(state) => state.thread.isRunning}>
                <ComposerPrimitive.Cancel asChild>
                  <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    aria-label="Detener respuesta"
                  >
                    <Square className="size-3.5 fill-current" />
                  </Button>
                </ComposerPrimitive.Cancel>
              </AuiIf>
            </div>
          </div>
          {attachmentError ? (
            <p role="alert" className="px-2 text-xs text-destructive">
              {attachmentError}
            </p>
          ) : null}
        </div>
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
};

type AssistantStatusMeta = {
  label: string;
  badgeStatus: "warning" | "danger" | "neutral";
};

// Referencias estables: el selector de useAuiState debe devolver el mismo
// valor mientras el estado no cambie (useSyncExternalStore).
const CANCELLED_STATUS_META: AssistantStatusMeta = { label: "Cancelada", badgeStatus: "warning" };
const ERROR_STATUS_META: AssistantStatusMeta = { label: "Error", badgeStatus: "danger" };
const INCOMPLETE_STATUS_META: AssistantStatusMeta = { label: "Incompleta", badgeStatus: "neutral" };

const getAssistantStatusMeta = (
  status: { type: string; reason?: string } | undefined,
): AssistantStatusMeta | null => {
  if (!status || status.type === "running" || status.type === "complete") return null;
  if (status.type === "incomplete" && status.reason === "cancelled") return CANCELLED_STATUS_META;
  if (status.type === "incomplete" && status.reason === "error") return ERROR_STATUS_META;
  if (status.type === "incomplete") return INCOMPLETE_STATUS_META;
  return null;
};

const AssistantMessage: FC = () => {
  const statusMeta = useAuiState((state) => getAssistantStatusMeta(state.message.status));

  return (
    <MessagePrimitive.Root className="relative -mb-5 pb-5" data-role="assistant">
      <MessageBubble variant="ghost" align="start" animateIn={false} className="px-1">
        <MessageBubbleContent className="max-w-none w-full px-1 py-0">
          <div className="leading-7 wrap-break-word text-sm sm:text-[0.9375rem]">
            <AuiIf condition={(state) => state.message.parts.length > 0}>
              <MessagePrimitive.Parts components={{ Text: MarkdownText }} />
            </AuiIf>
            <AuiIf
              condition={(state) =>
                state.message.status?.type === "running" && state.message.parts.length === 0
              }
            >
              <div className="inline-flex min-h-7 items-center gap-2 text-sm text-muted-foreground">
                <Loader
                  variant="dots"
                  size={18}
                  label="Escribiendo…"
                  className="text-muted-foreground"
                />
                <span aria-hidden="true">Escribiendo…</span>
              </div>
            </AuiIf>
            {statusMeta ? (
              <div className="mt-2">
                <Badge status={statusMeta.badgeStatus} size="sm" showIcon>
                  {statusMeta.label}
                </Badge>
              </div>
            ) : null}
            <MessagePrimitive.Error>
              <ErrorPrimitive.Root className="mt-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                <ErrorPrimitive.Message />
              </ErrorPrimitive.Root>
            </MessagePrimitive.Error>
          </div>
        </MessageBubbleContent>
      </MessageBubble>
      <PeopleNetCard />
      <div className="ms-1 flex min-h-8 items-center gap-1">
        <BranchPicker />
        <AssistantActionBar />
      </div>
    </MessagePrimitive.Root>
  );
};

const AssistantActionBar: FC = () => (
  <ActionBarPrimitive.Root
    hideWhenRunning
    autohide="not-last"
    className="flex gap-0.5 text-muted-foreground"
  >
    <ActionBarPrimitive.Copy asChild>
      <TooltipIconButton tooltip="Copiar" aria-label="Copiar respuesta" variant="ghost">
        <AuiIf condition={(state) => state.message.isCopied}>
          <Check className="size-4" />
        </AuiIf>
        <AuiIf condition={(state) => !state.message.isCopied}>
          <Copy className="size-4" />
        </AuiIf>
      </TooltipIconButton>
    </ActionBarPrimitive.Copy>
    <ActionBarPrimitive.Reload asChild>
      <TooltipIconButton tooltip="Regenerar" aria-label="Regenerar respuesta" variant="ghost">
        <RefreshCw className="size-4" />
      </TooltipIconButton>
    </ActionBarPrimitive.Reload>
    <ActionBarMorePrimitive.Root>
      <ActionBarMorePrimitive.Trigger asChild>
        <TooltipIconButton tooltip="Más acciones" aria-label="Más acciones" variant="ghost">
          <MoreHorizontal className="size-4" />
        </TooltipIconButton>
      </ActionBarMorePrimitive.Trigger>
      <ActionBarMorePrimitive.Content
        side="bottom"
        align="start"
        className="z-50 min-w-36 rounded-lg border border-border bg-popover p-1 shadow-md"
      >
        <ActionBarPrimitive.ExportMarkdown asChild>
          <ActionBarMorePrimitive.Item className="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm outline-none hover:bg-muted focus:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
            Exportar Markdown
          </ActionBarMorePrimitive.Item>
        </ActionBarPrimitive.ExportMarkdown>
      </ActionBarMorePrimitive.Content>
    </ActionBarMorePrimitive.Root>
  </ActionBarPrimitive.Root>
);

const UserMessage: FC = () => (
  <MessagePrimitive.Root className={USER_MESSAGE_ROOT_CLASS} data-role="user">
    <SentChatImages />
    <MessageBubble variant="soft" align="end" animateIn={false} className="relative">
      <MessageBubbleContent className={USER_MESSAGE_BUBBLE_CLASS}>
        <SentChatAttachments />
        <MessagePrimitive.Parts />
      </MessageBubbleContent>
      <ActionBarPrimitive.Root className="absolute start-full top-1/2 -ms-2 -translate-y-1/2 sm:-ms-1">
        <ActionBarPrimitive.Edit asChild>
          <TooltipIconButton tooltip="Editar" aria-label="Editar mensaje" variant="ghost">
            <Pencil className="size-4 translate-x-1 sm:translate-x-0.5" />
          </TooltipIconButton>
        </ActionBarPrimitive.Edit>
      </ActionBarPrimitive.Root>
    </MessageBubble>
    <div className="flex w-full justify-end">
      <BranchPicker />
    </div>
  </MessagePrimitive.Root>
);

const EditComposer: FC = () => (
  <MessagePrimitive.Root className="flex flex-col px-2">
    <ComposerPrimitive.Root className="ms-auto flex w-full flex-col gap-2">
      <ComposerChatImages align="end" />
      <div className="flex w-full max-w-[85%] flex-col gap-2 self-end rounded-xl border border-border bg-card p-2 shadow-sm">
        <ChatAttachmentList />
        <ComposerPrimitive.Input
          className="min-h-14 w-full resize-none bg-transparent px-2 py-1.5 text-sm outline-none"
          autoFocus
          addAttachmentOnPaste={false}
        />
        <div className="flex items-center justify-end gap-2">
          <ComposerPrimitive.Cancel asChild>
            <Button variant="ghost" size="sm">
              Cancelar
            </Button>
          </ComposerPrimitive.Cancel>
          <ComposerPrimitive.Send asChild>
            <Button variant="primary" size="sm">
              Actualizar
            </Button>
          </ComposerPrimitive.Send>
        </div>
      </div>
    </ComposerPrimitive.Root>
  </MessagePrimitive.Root>
);

const BranchPicker = ({ className, ...props }: BranchPickerPrimitive.Root.Props) => (
  <BranchPickerPrimitive.Root
    hideWhenSingleBranch
    className={cn("inline-flex items-center gap-0.5 text-xs text-muted-foreground", className)}
    {...props}
  >
    <BranchPickerPrimitive.Previous asChild>
      <TooltipIconButton tooltip="Anterior" aria-label="Rama anterior" variant="ghost">
        <ChevronLeft className="size-4" />
      </TooltipIconButton>
    </BranchPickerPrimitive.Previous>
    <span className="font-medium tabular-nums">
      <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
    </span>
    <BranchPickerPrimitive.Next asChild>
      <TooltipIconButton tooltip="Siguiente" aria-label="Rama siguiente" variant="ghost">
        <ChevronRight className="size-4" />
      </TooltipIconButton>
    </BranchPickerPrimitive.Next>
  </BranchPickerPrimitive.Root>
);
