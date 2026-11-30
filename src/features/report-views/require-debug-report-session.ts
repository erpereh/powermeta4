import "server-only";

import { notFound } from "next/navigation";

import { requireAuthContext } from "@/lib/auth/session";

export async function requireDebugReportSession() {
  const session = await requireAuthContext();
  if (session.authContext.mode !== "debug") notFound();
}
