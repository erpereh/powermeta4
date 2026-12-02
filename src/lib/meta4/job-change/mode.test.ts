import { describe, expect, it } from "vitest";

import { jobChangeMode } from "./mode";

/** `NODE_ENV` es obligatorio en `ProcessEnv`; aquí solo importa la variable del modo. */
const env = (value?: string): NodeJS.ProcessEnv =>
  ({
    NODE_ENV: "test",
    ...(value === undefined ? {} : { META4_JOB_CHANGE_MODE: value }),
  }) as NodeJS.ProcessEnv;

describe("jobChangeMode", () => {
  it("por defecto solo ensaya", () => {
    expect(jobChangeMode(env())).toBe("ensayo");
    expect(jobChangeMode(env(""))).toBe("ensayo");
    expect(jobChangeMode(env("plan"))).toBe("ensayo");
  });

  it("graba solo con el valor exacto", () => {
    expect(jobChangeMode(env("directo"))).toBe("directo");
    expect(jobChangeMode(env(" Directo "))).toBe("directo");
    expect(jobChangeMode(env("direct"))).toBe("ensayo");
  });
});
