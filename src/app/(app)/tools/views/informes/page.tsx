import { ReportViewsScreen } from "@/features/report-views/report-views-screen";
import { requireDebugReportSession } from "@/features/report-views/require-debug-report-session";

export default async function ReportCatalogPage() {
  await requireDebugReportSession();
  return <ReportViewsScreen view="reports" />;
}
