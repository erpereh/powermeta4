import {
  fromThreadMessageLike,
  type MessageStatus as RuntimeMessageStatus,
  type ThreadMessage,
  type ThreadMessageLike,
} from "@assistant-ui/react";

import { toAssistantUiMessageStatus } from "@/lib/chat/message-status";
import {
  attachmentDownloadUrl,
  readChatAttachments,
  stripInternalParts,
} from "@/lib/chat/chat-data";
import { toRuntimeAttachment } from "@/lib/chat/chat-attachment-adapter";
import type { Message, MessageContent } from "@/types/chat";

export const getMessagePlainText = (content: MessageContent): string => {
  if (typeof content === "string") return content;
  return content
    .filter((part) => part.type === "text")
    .map((part) => ("text" in part ? part.text : ""))
    .join("");
};

const assistantStatus = (message: Message): RuntimeMessageStatus =>
  toAssistantUiMessageStatus(
    message.status,
    message.errorCode,
    message.status === "failed" && !message.errorCode ? getMessagePlainText(message.content) : null,
  );

type ChatAttachmentScope = {
  companyId: string;
  conversationId: string;
  pendingImage?: (id: string) => File | undefined;
};

export const toThreadMessageLike = (
  message: Message,
  scope?: ChatAttachmentScope,
): ThreadMessageLike =>
  message.role === "assistant"
    ? {
        role: message.role,
        id: message.id,
        createdAt: new Date(message.createdAt),
        content: stripInternalParts(message.content),
        status: assistantStatus(message),
      }
    : {
        role: message.role,
        id: message.id,
        createdAt: new Date(message.createdAt),
        content: stripInternalParts(message.content),
        attachments: readChatAttachments(message.content).map((attachment) =>
          toRuntimeAttachment(
            attachment,
            scope?.pendingImage?.(attachment.id) ??
              (scope &&
                attachmentDownloadUrl(scope.companyId, scope.conversationId, attachment.id, true)),
          ),
        ),
      };

export const toThreadMessage = (message: Message, scope?: ChatAttachmentScope): ThreadMessage => {
  const status: RuntimeMessageStatus =
    message.role === "assistant" ? assistantStatus(message) : { type: "complete", reason: "stop" };
  return fromThreadMessageLike(toThreadMessageLike(message, scope), message.id, status);
};
