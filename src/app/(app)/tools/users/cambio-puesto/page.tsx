import { Suspense } from "react";

import { ToolsPageHeader } from "@/components/tools/tools-page-header";
import { UsersJobChange } from "@/components/tools/users/users-job-change";
import { ToastNotice } from "@/components/system";
import { requireAuthContext } from "@/lib/auth/session";
import { Meta4SessionRequiredError } from "@/lib/meta4/errors";
import { loadHireCatalogState } from "@/lib/meta4/hire/catalog-queries";
import { getJobChangeMode } from "@/lib/meta4/job-change/service";

export default function JobChangePage() {
  return (
    <main className="flex min-h-svh flex-col">
      <ToolsPageHeader
        title="Cambiar puesto o categoría"
        icon="user-job-change"
        moduleId="users"
        contentClassName="mx-auto w-full max-w-3xl"
      />
      <Suspense>
        <JobChangePageContent />
      </Suspense>
    </main>
  );
}

async function JobChangePageContent() {
  const authSession = await requireAuthContext();
  if (authSession.authContext.mode !== "meta4" || !authSession.authContext.canUseMeta4) {
    const error = new Meta4SessionRequiredError();
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-5 sm:px-6">
        <ToastNotice title="Sesión Meta4 requerida" description={error.message} />
        <p className="text-sm text-muted-foreground">
          Inicia sesión con Meta4 para usar esta acción.
        </p>
      </div>
    );
  }

  const catalogs = await loadHireCatalogState(authSession);
  return (
    <UsersJobChange
      key={catalogs.status === "ready" ? catalogs.society : "unavailable"}
      catalogs={catalogs}
      mode={getJobChangeMode()}
    />
  );
}
