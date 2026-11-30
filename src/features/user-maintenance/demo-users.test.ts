import { describe, expect, it } from "vitest";

import {
  DEMO_USERS,
  matchesDemoUser,
  updateAssignment,
  updatePortalProfile,
  updateProfessionalProfiles,
  validateDates,
  validateDemoUser,
} from "./demo-users";

describe("temporary user maintenance", () => {
  const employee = DEMO_USERS[0]!;

  it("finds names without accents, person IDs, application IDs and edited display names", () => {
    expect(matchesDemoUser(employee, " alex demo-101  ")).toBe(true);
    expect(matchesDemoUser(employee, employee.userId.toLowerCase())).toBe(true);
    expect(matchesDemoUser({ ...employee, displayName: "Nombre de muestra" }, "muestra")).toBe(
      true,
    );
    expect(matchesDemoUser(employee, "otra persona")).toBe(false);
  });

  it("validates calendar dates, inclusive date ranges and an optional end date", () => {
    expect(validateDates({ start: "2024-02-29", end: "2024-02-29" })).toBeNull();
    expect(validateDates({ start: "2025-02-29", end: "" }, true)).toMatch(/inicio/);
    expect(validateDates({ start: "2025-03-01", end: "2025-02-28" })).toMatch(/posterior/);
    expect(validateDates({ start: "2025-03-01", end: "" })).toMatch(/fin/);
    expect(validateDates({ start: "2025-03-01", end: "" }, true)).toBeNull();
  });

  it("rejects overlapping active SSE and SSM periods including a shared boundary", () => {
    const both = updatePortalProfile(employee, "SSM", true);
    expect(validateDemoUser(both)).toMatchObject({ message: expect.stringContaining("solaparse") });
    const touching = updateAssignment(both, "SSM", {
      dates: { start: "2030-12-31", end: "2032-12-31" },
    });
    expect(validateDemoUser(touching)).toMatchObject({
      message: expect.stringContaining("solaparse"),
    });
    expect(
      validateDemoUser(
        updateAssignment(touching, "SSM", { dates: { start: "2031-01-01", end: "2032-12-31" } }),
      ),
    ).toBeNull();
    expect(validateDemoUser(updatePortalProfile(touching, "SSM", false))).toBeNull();
  });

  it("preserves other assignments and clears the default when its profile is removed", () => {
    const removedSse = updatePortalProfile(employee, "SSE", false);
    expect(removedSse.defaultProfile).toBeNull();
    expect(employee.defaultProfile).toBe("SSE");

    const both = updateProfessionalProfiles(employee, new Set(["rrhh", "admin"]));
    const commented = updateAssignment(both, "rrhh", { comment: "Comentario de prueba" });
    const reduced = updateProfessionalProfiles(
      { ...commented, defaultProfile: "admin" },
      new Set(["rrhh"]),
    );
    expect(reduced.defaultProfile).toBeNull();
    expect(reduced.profiles.rrhh?.comment).toBe("Comentario de prueba");
    expect(reduced.profiles.SSE).toEqual(employee.profiles.SSE);
    expect(reduced.profiles.admin).toBeUndefined();
  });

  it("edits society access independently for each profile", () => {
    const both = updateProfessionalProfiles(employee, new Set(["rrhh"]));
    const dates = { start: "2026-01-10", end: "2026-10-15" };
    const updated = updateAssignment(both, "rrhh", { societies: { "DEMO-N": dates } });
    expect(updated.profiles.rrhh?.societies["DEMO-N"]).toEqual(dates);
    expect(updated.profiles.SSE).toEqual(employee.profiles.SSE);
    expect(both.profiles.rrhh?.societies).toEqual({});
  });
});
