import { beforeEach, expect, it, vi } from "vitest";

import ReportCatalogPage from "@/app/(app)/tools/views/informes/page";
import ReportConceptsPage from "@/app/(app)/tools/views/relacion-informes-conceptos/page";

const { requireAuthContext, notFound } = vi.hoisted(() => ({
  requireAuthContext: vi.fn(),
  notFound: vi.fn(() => {
    throw new Error("not found");
  }),
}));

vi.mock("@/lib/auth/session", () => ({ requireAuthContext }));
vi.mock("next/navigation", () => ({ notFound }));
vi.mock("@/features/report-views/report-views-screen", () => ({ ReportViewsScreen: () => null }));

beforeEach(() => vi.clearAllMocks());

it.each([ReportCatalogPage, ReportConceptsPage])(
  "requires a DEBUG session for %p",
  async (page) => {
    requireAuthContext.mockRejectedValueOnce(new Error("redirect to login"));
    await expect(page()).rejects.toThrow("redirect to login");

    requireAuthContext.mockResolvedValueOnce({ authContext: { mode: "meta4" } });
    await expect(page()).rejects.toThrow("not found");

    requireAuthContext.mockResolvedValueOnce({ authContext: { mode: "debug" } });
    await expect(page()).resolves.toBeTruthy();
  },
);
