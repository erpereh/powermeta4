import "server-only";

import { notFound } from "next/navigation";

import { isDebugSession } from "@/lib/auth/debug-session";
import { requireAuthContext } from "@/lib/auth/session";

export async function requireDebugReportSession() {
  const session = await requireAuthContext();
  if (!isDebugSession(session.authContext)) notFound();
}
