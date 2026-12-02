import "server-only";

import sharp from "sharp";

import { ChatAttachmentError } from "./attachment-extraction";
import { MAX_FILE_BYTES } from "./chat-data";

const MAX_IMAGE_PIXELS = 40_000_000;
const MAX_VISION_BYTES = 2 * 1024 * 1024;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function matchesImageSignature(bytes: Uint8Array, mimeType: string) {
  const prefix = Buffer.from(bytes.subarray(0, 12));
  switch (mimeType) {
    case "image/png":
      return prefix.subarray(0, 8).equals(PNG_SIGNATURE);
    case "image/jpeg":
      return prefix[0] === 0xff && prefix[1] === 0xd8 && prefix[2] === 0xff;
    case "image/webp":
      return (
        prefix.toString("ascii", 0, 4) === "RIFF" && prefix.toString("ascii", 8, 12) === "WEBP"
      );
    default:
      return false;
  }
}

async function openChatImage(bytes: Uint8Array, mimeType: string) {
  if (!bytes.length) throw new ChatAttachmentError("La imagen está vacía.");
  if (bytes.length > MAX_FILE_BYTES)
    throw new ChatAttachmentError("Cada archivo admite hasta 5 MiB.", 413);
  if (!matchesImageSignature(bytes, mimeType))
    throw new ChatAttachmentError("El formato de la imagen no coincide con su extensión.");

  const image = sharp(bytes, { limitInputPixels: MAX_IMAGE_PIXELS, failOn: "warning" });
  const metadata = await image.metadata();
  if (
    `image/${metadata.format}` !== mimeType ||
    metadata.width * metadata.height > MAX_IMAGE_PIXELS ||
    (metadata.pages ?? 1) > 1
  ) {
    throw new ChatAttachmentError(
      "Usa una imagen estática cuyo formato coincida con su extensión.",
    );
  }
  return image;
}

export async function validateChatImage(bytes: Uint8Array, mimeType: string) {
  try {
    const image = await openChatImage(bytes, mimeType);
    await image.stats();
  } catch (error) {
    if (error instanceof ChatAttachmentError) throw error;
    throw new ChatAttachmentError("La imagen no se puede leer o supera los 40 megapíxeles.");
  }
}

export async function encodeChatImage(bytes: Uint8Array, mimeType: string): Promise<string> {
  const image = await openChatImage(bytes, mimeType);
  const render = (edge: number, quality: number) =>
    image
      .clone()
      .autoOrient()
      .resize(edge, edge, { fit: "inside", withoutEnlargement: true })
      .flatten({ background: "white" })
      .jpeg({ quality, chromaSubsampling: "4:4:4" })
      .toBuffer();
  const full = await render(2048, 88);
  const result = full.length <= MAX_VISION_BYTES ? full : await render(1536, 75);
  if (result.length > MAX_VISION_BYTES)
    throw new ChatAttachmentError("La imagen supera el tamaño disponible para el modelo.");
  return `data:image/jpeg;base64,${result.toString("base64")}`;
}
