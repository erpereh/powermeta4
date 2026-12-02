import { DatabaseSync } from "node:sqlite";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { bootstrapDatabase } from "@/server/database/bootstrap";
import { runMigrations } from "@/server/database/migrations";

import { savedPeopleRepository } from "./saved-people";

const owner = { mode: "debug", username: "DEMO.CUENTA" } as const;
const firstPerson = "DEMO.PERSONA01";
const secondPerson = "DEMO.PERSONA02";

describe("saved impersonations", () => {
  let database: DatabaseSync;
  let companyId: string;

  beforeEach(() => {
    database = new DatabaseSync(":memory:");
    runMigrations(database);
    companyId = bootstrapDatabase(database).company.id;
  });

  afterEach(() => database.close());

  it("adds distinct selections atomically and persists only fictional IDs", async () => {
    const repository = savedPeopleRepository(companyId, owner, database);
    expect(repository.list()).toEqual([]);

    await Promise.all([
      repository.change("save", firstPerson),
      repository.change("save", secondPerson),
      repository.change("save", firstPerson),
    ]);

    const reopened = savedPeopleRepository(companyId, owner, database);
    expect(reopened.list()).toEqual([secondPerson, firstPerson]);
    expect(() => reopened.change("save", "unknown")).toThrow();
    expect(await reopened.change("remove", firstPerson)).toEqual([secondPerson]);
    expect(reopened.list()).toEqual([secondPerson]);
    const row = database
      .prepare(
        "SELECT key, value_json FROM workspace_settings WHERE key LIKE 'impersonation.saved.%'",
      )
      .get();
    expect(row?.key).toMatch(/^impersonation\.saved\.[a-f0-9]{64}$/);
    expect(row?.value_json).toBe(JSON.stringify([secondPerson]));
  });

  it("isolates saved people by workspace, account, and authentication mode", async () => {
    await savedPeopleRepository(companyId, owner, database).change("save", firstPerson);
    database
      .prepare(
        `INSERT INTO companies (id, name, short_name, icon, color, created_at, updated_at)
       VALUES ('other', 'Otra empresa', 'Otra', 'building', 'blue', '', '')`,
      )
      .run();

    expect(savedPeopleRepository("other", owner, database).list()).toEqual([]);
    expect(
      savedPeopleRepository(companyId, { ...owner, username: "DEMO.OTRA" }, database).list(),
    ).toEqual([]);
    expect(savedPeopleRepository(companyId, { ...owner, mode: "meta4" }, database).list()).toEqual(
      [],
    );
  });
});
