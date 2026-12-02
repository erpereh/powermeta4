import { ReportViewsScreen } from "@/features/report-views/report-views-screen";
import { requireDebugReportSession } from "@/features/report-views/require-debug-report-session";

export default async function ReportConceptsPage() {
  await requireDebugReportSession();
  return <ReportViewsScreen view="concepts" />;
}
