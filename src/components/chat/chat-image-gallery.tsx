"use client";

import type { Attachment } from "@assistant-ui/react";
import { ChevronLeft, ChevronRight, FileImage, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";

import { Button, Modal, ToastNotice } from "@/components/system";
import { cn } from "@/lib/utils";

function useImageSource(attachment?: Attachment) {
  const image = attachment?.content?.find((part) => part.type === "image");
  const file = image ? undefined : attachment?.file;
  const [preview, setPreview] = useState<{ file: File; url: string }>();

  useEffect(() => {
    if (!file || !URL.createObjectURL) return;
    const url = URL.createObjectURL(file);
    setPreview({ file, url });
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return image?.image ?? (preview?.file === file ? preview?.url : undefined);
}

function ImageTile({
  attachment,
  onOpen,
  onRemove,
}: {
  attachment: Attachment;
  onOpen: () => void;
  onRemove?: () => void;
}) {
  const src = useImageSource(attachment);
  const status = attachment.status;
  const error =
    status.type === "incomplete" ? (status.message ?? "Error al subir la imagen.") : null;
  const errorId = useId();

  return (
    <li className="w-20 shrink-0 sm:w-24">
      <div className="group/image relative size-20 sm:size-24">
        <button
          type="button"
          aria-label={`Ampliar ${attachment.name}`}
          aria-haspopup="dialog"
          aria-describedby={error ? errorId : undefined}
          title={attachment.name}
          disabled={!src}
          onClick={(event) => {
            event.currentTarget.focus();
            onOpen();
          }}
          className="grid size-full cursor-zoom-in place-items-center overflow-hidden rounded-xl border border-border bg-muted text-muted-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default"
        >
          {src ? (
            <Image
              src={src}
              alt=""
              width={96}
              height={96}
              unoptimized
              className="size-full object-cover"
            />
          ) : (
            <FileImage className="size-5" aria-hidden="true" />
          )}
        </button>
        {status.type === "running" ? (
          <span
            role="status"
            className="pointer-events-none absolute inset-x-1 bottom-1 rounded-md bg-background/90 px-1 text-center text-xs text-foreground"
          >
            Cargando…
          </span>
        ) : null}
        {onRemove ? (
          <button
            type="button"
            aria-label={`Quitar ${attachment.name}`}
            onClick={onRemove}
            className="absolute end-0 top-0 grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring [@media(hover:hover)_and_(pointer:fine)]:size-8 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/image:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-focus-within/image:opacity-100"
          >
            <span className="grid size-6 place-items-center rounded-full border border-border bg-background text-foreground shadow-sm">
              <X className="size-4" aria-hidden="true" />
            </span>
          </button>
        ) : null}
      </div>
      {error ? (
        <>
          <ToastNotice title="No se pudo subir la imagen" description={error} />
          <span id={errorId} className="sr-only">
            {error}
          </span>
        </>
      ) : null}
    </li>
  );
}

function ImageViewer({
  attachment,
  index,
  count,
  onOpenChange,
  onStep,
}: {
  attachment?: Attachment;
  index: number;
  count: number;
  onOpenChange: (open: boolean) => void;
  onStep: (step: number) => void;
}) {
  const src = useImageSource(attachment);
  const open = Boolean(attachment);
  const title = attachment?.name ?? "Imágenes adjuntas";

  useEffect(() => {
    if (!open || count < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      onStep(event.key === "ArrowLeft" ? -1 : 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count, onStep, open]);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      size="viewport"
      className="max-w-6xl wrap-anywhere"
    >
      <div className="relative min-h-0 flex-1" aria-busy={open && !src}>
        {src ? <Image src={src} alt={title} fill unoptimized className="object-contain" /> : null}
      </div>
      {count > 1 ? (
        <div className="flex shrink-0 items-center justify-center gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Imagen anterior"
            disabled={index <= 0}
            onClick={() => onStep(-1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <span
            role="status"
            className="min-w-12 text-center text-sm tabular-nums text-muted-foreground"
          >
            {index + 1} de {count}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Imagen siguiente"
            disabled={index >= count - 1}
            onClick={() => onStep(1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      ) : null}
    </Modal>
  );
}

export function ChatImageGallery({
  attachments,
  align = "start",
  onRemove,
}: {
  attachments: readonly Attachment[];
  align?: "start" | "end";
  onRemove?: (id: string) => void;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const index = attachments.findIndex(({ id }) => id === activeId);
  const onOpenChange = useCallback((open: boolean) => {
    if (!open) setActiveId(null);
  }, []);
  const onStep = useCallback(
    (step: number) => {
      setActiveId((id) => {
        const current = attachments.findIndex((attachment) => attachment.id === id);
        return current < 0 ? null : (attachments[current + step]?.id ?? id);
      });
    },
    [attachments],
  );

  if (!attachments.length) return null;

  return (
    <>
      <ul
        aria-label="Imágenes adjuntas"
        className={cn("flex max-w-full flex-wrap gap-2", align === "end" && "justify-end self-end")}
      >
        {attachments.map((attachment) => (
          <ImageTile
            key={attachment.id}
            attachment={attachment}
            onOpen={() => setActiveId(attachment.id)}
            onRemove={onRemove ? () => onRemove(attachment.id) : undefined}
          />
        ))}
      </ul>
      <ImageViewer
        attachment={attachments[index]}
        index={index}
        count={attachments.length}
        onOpenChange={onOpenChange}
        onStep={onStep}
      />
    </>
  );
}
