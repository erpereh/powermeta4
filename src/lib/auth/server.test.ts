import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it, vi } from "vitest";

import { closeDatabase, getDatabase } from "@/server/database/client";
import { runMigrations } from "@/server/database/migrations";

import { getAuthService, resetAuthService } from "./server";

it("creates and resolves a DEBUG session without Meta4 configuration", async () => {
  const root = mkdtempSync(join(tmpdir(), "powermeta4-auth-debug-"));
  vi.stubEnv("POWERMETA4_DATA_DIR", root);
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("POWERMETA4_DEBUG_AUTH", "true");
  vi.stubEnv("META4_BASE_URL", undefined);

  try {
    runMigrations(getDatabase());
    const auth = getAuthService();
    const { sessionNonce } = await auth.debugLogin();

    await expect(auth.resolveSession(sessionNonce)).resolves.toMatchObject({
      authContext: { mode: "debug", canUseMeta4: false },
    });
  } finally {
    resetAuthService();
    closeDatabase();
    vi.unstubAllEnvs();
    rmSync(root, { recursive: true, force: true });
  }
});
