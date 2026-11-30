import { describe, expect, it } from "vitest";

import {
  DEMO_APPLICATION_USERS,
  normalizeApplicationUser,
  validateApplicationUser,
} from "./demo-application-users";

const example = DEMO_APPLICATION_USERS[0];

describe("application user demo validation", () => {
  it("accepts the examples, an open-ended account, and equal dates", () => {
    for (const user of DEMO_APPLICATION_USERS) expect(validateApplicationUser(user)).toEqual({});
    expect(
      validateApplicationUser({ ...example, dates: { start: "2026-03-01", end: "2026-03-01" } }),
    ).toEqual({});
  });

  it("validates the account dates, name and alias", () => {
    expect(
      validateApplicationUser({
        ...example,
        dates: { start: "2026-02-29", end: "" },
        displayName: "  ",
        alias: { name: "  ", domainId: "" },
      }),
    ).toMatchObject({
      start: expect.any(String),
      displayName: expect.any(String),
      aliasName: expect.any(String),
      domainId: expect.any(String),
    });
    expect(
      validateApplicationUser({ ...example, dates: { start: "2026-03-01", end: "2026-02-28" } }),
    ).toHaveProperty("end");
  });

  it("validates expiration only when enabled and clears disabled expiration on save", () => {
    const user = {
      ...example,
      passwordExpires: true,
      expiry: { date: "", periodDays: "0", noticeDays: "-1" },
    };
    expect(validateApplicationUser(user)).toMatchObject({
      expiryDate: expect.any(String),
      periodDays: expect.any(String),
      noticeDays: expect.any(String),
    });
    const expiry = { date: "2030-01-01", periodDays: "30", noticeDays: "31" };
    expect(validateApplicationUser({ ...user, expiry })).toHaveProperty("noticeDays");
    expect(validateApplicationUser({ ...user, expiry: { ...expiry, noticeDays: "30" } })).toEqual(
      {},
    );
    const disabled = { ...user, expiry, passwordExpires: false };
    expect(validateApplicationUser(disabled)).toEqual({});
    expect(normalizeApplicationUser(disabled).expiry).toEqual({
      date: "",
      periodDays: "",
      noticeDays: "",
    });
  });

  it.each(["", "-1", "1.5", "2e2", "9007199254740993"])(
    "rejects %j connection attempts",
    (attempts) => {
      expect(validateApplicationUser({ ...example, attempts })).toHaveProperty("attempts");
    },
  );
});
