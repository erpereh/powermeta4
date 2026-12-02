import "server-only";

/**
 * Grabación de «Mantenimiento de usuarios». Meta4 guarda la pantalla completa
 * en una sola transacción, así que los campos de la cuenta, los accesos por
 * sociedad (`M4RSC_APP_USR_ROLE`) y los alias (`M4RSC_USER_ALIAS`) van juntos.
 *
 * - Modo **ensayo** (el de por defecto): la transacción termina siempre en
 *   `ROLLBACK`.
 * - Modo **directo** (`META4_APP_USER_MODE=directo` y confirmación expresa):
 *   confirma la transacción solo si cada sentencia afectó a una sola fila.
 *
 * Ninguna de las tres tablas tiene auditoría en esta base, así que del cambio
 * solo quedan `ID_SECUSER`, `ID_APPROLE` y `DT_LAST_UPDATE` de cada fila.
 */
import sql from "mssql";

import { createPeopleNetTransaction, getPeopleNetWritePool } from "@/lib/peoplenet/client";
import type { PeopleNetRequest } from "@/lib/peoplenet/sql-surface";

import type { AppUserAccessOperation, AppUserAliasOperation } from "./accesses";
import { appUserEditableField, type AppUserFieldValue } from "./editable";
import type { AppUserChange } from "./types";
import { appUserChanges, AppUserWriteError, bindAppUserValue, sqlName } from "./write";
import type { AppUserRowOwner } from "./write";

export type UserMaintenancePlan = {
  readonly values: ReadonlyMap<string, AppUserFieldValue>;
  readonly accesses: readonly AppUserAccessOperation[];
  readonly aliases: readonly AppUserAliasOperation[];
};

export type UserMaintenanceWriteReport = {
  readonly account: readonly AppUserChange[];
  readonly accesses: readonly AppUserAccessOperation[];
  readonly aliases: readonly AppUserAliasOperation[];
  readonly statements: readonly string[];
  readonly committed: boolean;
};

const ACCESS_TABLE = "M4RSC_APP_USR_ROLE";
const ALIAS_TABLE = "M4RSC_USER_ALIAS";

/** `DT_START` y `DT_END` llegan como `yyyy-mm-dd` y la columna es `datetime`. */
const dateParam = (value: string | null): Date | null =>
  value === null ? null : new Date(`${value}T00:00:00Z`);

const ACCESS_KEY = `${sqlName("ID_APP_USR")} = @user AND ${sqlName("ID_APP_ROLE")} = @role AND ${sqlName("ID_ORGANIZATION_US")} = @society`;
const ALIAS_KEY = `${sqlName("ID_APPUSER")} = @user AND ${sqlName("ID_DOMAIN")} = @domain`;
const STAMP = `${sqlName("ID_SECUSER")} = @secUser, ${sqlName("ID_APPROLE")} = @appRole, ${sqlName("DT_LAST_UPDATE")} = @updatedAt`;

export const applyUserMaintenance = async (
  appUserId: string,
  current: Readonly<Record<string, unknown>>,
  plan: UserMaintenancePlan,
  owner: AppUserRowOwner,
  options: { readonly commit?: boolean } = {},
): Promise<UserMaintenanceWriteReport> => {
  const account = appUserChanges(current, plan.values);
  const statements: string[] = [];
  const empty = { account, accesses: [], aliases: [], statements, committed: false } as const;
  if (account.length === 0 && plan.accesses.length === 0 && plan.aliases.length === 0) {
    return empty;
  }

  const pool = await getPeopleNetWritePool();
  const transaction = createPeopleNetTransaction(pool);
  await transaction.begin();
  const updatedAt = new Date();

  /** Sello que pone la LDB en cada fila que escribe. */
  const stamp = (request: PeopleNetRequest): void => {
    request.input("secUser", sql.VarChar(30), owner.secUser);
    request.input("appRole", sql.VarChar(30), owner.appRole);
    request.input("updatedAt", sql.DateTime, updatedAt);
  };

  const run = async (
    statement: string,
    bindings: (request: PeopleNetRequest) => void,
    description: string,
  ): Promise<void> => {
    statements.push(statement);
    const request = transaction.request();
    bindings(request);
    const result = await request.query(statement);
    const affected = result.rowsAffected[0] ?? 0;
    if (affected !== 1) {
      throw new AppUserWriteError(`${description} afectó a ${affected} filas en lugar de a una.`);
    }
  };

  const accessBindings =
    (row: { appRole: string; society: string; start?: string | null; end?: string | null }) =>
    (request: PeopleNetRequest): void => {
      request.input("user", sql.VarChar(30), appUserId);
      request.input("role", sql.VarChar(30), row.appRole);
      request.input("society", sql.VarChar(4), row.society);
      if (row.start !== undefined) request.input("start", sql.DateTime, dateParam(row.start));
      if (row.end !== undefined) request.input("end", sql.DateTime, dateParam(row.end));
    };

  try {
    if (account.length > 0) {
      const assignments: string[] = [];
      const request = transaction.request();
      account.forEach((change, index) => {
        const field = appUserEditableField(change.column);
        if (!field) throw new AppUserWriteError(`La columna ${change.column} no es editable.`);
        assignments.push(`${sqlName(change.column)} = @v${index}`);
        bindAppUserValue(request, `v${index}`, field, change.to);
      });
      stamp(request);
      request.input("key", sql.VarChar(30), appUserId);
      const statement = `UPDATE M4RSC_APPUSER SET ${assignments.join(", ")}, ${STAMP} WHERE ${sqlName("ID_APP_USER")} = @key`;
      statements.push(statement);
      const result = await request.query(statement);
      if ((result.rowsAffected[0] ?? 0) !== 1) {
        throw new AppUserWriteError("El cambio de la cuenta no afectó a una sola fila.");
      }
    }

    for (const operation of plan.accesses) {
      if (operation.kind === "insert") {
        await run(
          `INSERT INTO ${ACCESS_TABLE} (${sqlName("ID_APP_USR")}, ${sqlName("ID_APP_ROLE")}, ${sqlName("ID_ORGANIZATION_US")}, ${sqlName("DT_START")}, ${sqlName("DT_END")}, ${sqlName("ID_SECUSER")}, ${sqlName("ID_APPROLE")}, ${sqlName("DT_LAST_UPDATE")}) VALUES (@user, @role, @society, @start, @end, @secUser, @appRole, @updatedAt)`,
          (request) => {
            accessBindings(operation.row)(request);
            stamp(request);
          },
          `El alta del perfil ${operation.row.appRole} en ${operation.row.society}`,
        );
        continue;
      }
      if (operation.kind === "update") {
        await run(
          `UPDATE ${ACCESS_TABLE} SET ${sqlName("DT_START")} = @start, ${sqlName("DT_END")} = @end, ${STAMP} WHERE ${ACCESS_KEY}`,
          (request) => {
            accessBindings(operation.row)(request);
            stamp(request);
          },
          `El cambio de vigencia del perfil ${operation.row.appRole} en ${operation.row.society}`,
        );
        continue;
      }
      await run(
        `DELETE FROM ${ACCESS_TABLE} WHERE ${ACCESS_KEY}`,
        accessBindings(operation.key),
        `La baja del perfil ${operation.key.appRole} en ${operation.key.society}`,
      );
    }

    for (const operation of plan.aliases) {
      if (operation.kind === "insert") {
        await run(
          `INSERT INTO ${ALIAS_TABLE} (${sqlName("ID_APPUSER")}, ${sqlName("ID_DOMAIN")}, ${sqlName("USER_ALIAS")}, ${sqlName("ID_SECUSER")}, ${sqlName("ID_APPROLE")}, ${sqlName("DT_LAST_UPDATE")}) VALUES (@user, @domain, @alias, @secUser, @appRole, @updatedAt)`,
          (request) => {
            request.input("user", sql.VarChar(30), appUserId);
            request.input("domain", sql.VarChar(255), operation.row.domain);
            request.input("alias", sql.VarChar(255), operation.row.alias);
            stamp(request);
          },
          `El alta del alias en ${operation.row.domain}`,
        );
        continue;
      }
      if (operation.kind === "update") {
        await run(
          `UPDATE ${ALIAS_TABLE} SET ${sqlName("USER_ALIAS")} = @alias, ${STAMP} WHERE ${ALIAS_KEY}`,
          (request) => {
            request.input("user", sql.VarChar(30), appUserId);
            request.input("domain", sql.VarChar(255), operation.row.domain);
            request.input("alias", sql.VarChar(255), operation.row.alias);
            stamp(request);
          },
          `El cambio del alias en ${operation.row.domain}`,
        );
        continue;
      }
      await run(
        `DELETE FROM ${ALIAS_TABLE} WHERE ${ALIAS_KEY}`,
        (request) => {
          request.input("user", sql.VarChar(30), appUserId);
          request.input("domain", sql.VarChar(255), operation.domain);
        },
        `La baja del alias en ${operation.domain}`,
      );
    }

    if (options.commit === true) {
      await transaction.commit();
      return {
        account,
        accesses: plan.accesses,
        aliases: plan.aliases,
        statements,
        committed: true,
      };
    }
    await transaction.rollback();
    return {
      account,
      accesses: plan.accesses,
      aliases: plan.aliases,
      statements,
      committed: false,
    };
  } catch (error) {
    try {
      await transaction.rollback();
    } catch {
      // La transacción ya estaba deshecha.
    }
    if (error instanceof AppUserWriteError) throw error;
    throw new AppUserWriteError(
      error instanceof Error ? error.message : "PeopleNet rechazó el cambio.",
    );
  }
};
