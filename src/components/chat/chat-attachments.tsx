"use client";

import { AttachmentPrimitive, MessagePrimitive, useAui, useAuiState } from "@assistant-ui/react";
import { FileText } from "lucide-react";

import { FileUploadList, type FileUploadItem } from "@/components/system";
import { getRuntimeAttachments } from "@/lib/chat/chat-attachment-adapter";

import { ChatImageGallery } from "./chat-image-gallery";

export function ComposerChatImages({ align }: { align?: "start" | "end" }) {
  const aui = useAui();
  const attachments = useAuiState((state) => state.composer.attachments);

  return (
    <ChatImageGallery
      attachments={attachments.filter(({ type }) => type === "image")}
      align={align}
      onRemove={(id) => void aui.composer.attachment({ id }).remove()}
    />
  );
}

export function ChatAttachmentList() {
  const aui = useAui();
  const attachments = useAuiState((state) => state.composer.attachments);
  const documents = attachments.filter(({ type }) => type !== "image");
  if (!documents.length) return null;

  const items = documents.map((attachment): FileUploadItem => {
    const status = attachment.status;
    return {
      id: attachment.id,
      name: attachment.name,
      type: attachment.contentType,
      size:
        attachment.file?.size ??
        (attachment.status.type === "complete"
          ? (getRuntimeAttachments([attachment])[0]?.sizeBytes ?? 0)
          : 0),
      status:
        status.type === "running" ? "uploading" : status.type === "incomplete" ? "error" : "queued",
      error: status.type === "incomplete" ? status.message : undefined,
    };
  });

  return (
    <FileUploadList
      items={items}
      removeLabel={(item) => `Quitar ${item.name}`}
      onRemove={(item) => {
        void aui.composer.attachment({ id: item.id }).remove();
      }}
      classNames={{
        queue: "grid max-h-40 gap-1 overflow-y-auto px-1",
        item: "rounded-lg p-2",
        leading: "size-8 rounded-md [&>svg]:size-4",
        progress: "hidden",
        action: "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
      }}
    />
  );
}

export function SentChatImages() {
  const attachments = useAuiState((state) => state.message.attachments);
  return (
    <ChatImageGallery
      attachments={attachments?.filter(({ type }) => type === "image") ?? []}
      align="end"
    />
  );
}

export function SentChatAttachments() {
  const attachments = useAuiState((state) => state.message.attachments);
  if (!attachments?.some(({ type }) => type !== "image")) return null;

  return (
    <div className="mb-1 flex flex-wrap gap-1.5">
      <MessagePrimitive.Attachments>
        {({ attachment }) =>
          attachment.type !== "image" && (
            <AttachmentPrimitive.Root className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
              <FileText className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="min-w-0 max-w-full truncate">
                <AttachmentPrimitive.Name />
              </span>
            </AttachmentPrimitive.Root>
          )
        }
      </MessagePrimitive.Attachments>
    </div>
  );
}
