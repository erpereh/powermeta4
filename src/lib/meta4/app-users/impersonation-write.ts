import "server-only";

/**
 * Grabación de la suplantación de usuarios. Las tres tablas van en una sola
 * transacción, como la pantalla de Meta4.
 *
 * - Modo **ensayo** (el de por defecto): la transacción termina siempre en
 *   `ROLLBACK`.
 * - Modo **directo** (`META4_APP_USER_MODE=directo` y confirmación expresa):
 *   confirma la transacción solo si cada sentencia afectó a una sola fila.
 *
 * Ninguna de las tres tablas tiene auditoría, y una fila en
 * `M4RSC_USERS_TO_IMPERSONATE` **autoriza a un usuario a actuar como otro**:
 * es un permiso de seguridad, no un dato más de la ficha.
 */
import sql from "mssql";

import { createPeopleNetTransaction, getPeopleNetWritePool } from "@/lib/peoplenet/client";
import type { PeopleNetRequest } from "@/lib/peoplenet/sql-surface";

import type { ImpersonationPlan } from "./impersonation";
import type { ImpersonationWriteReport } from "./types";
import { AppUserWriteError, sqlName, type AppUserRowOwner } from "./write";

const TARGETS_TABLE = "M4RSC_USERS_TO_IMPERSONATE";
const DEBUG_TABLE = "M4RSC_DEBUG_USERS";
const IDENTITY_TABLE = "M4RSC_USER_IMPERS";

const STAMP_COLUMNS = `${sqlName("ID_SECUSER")}, ${sqlName("ID_APPROLE")}, ${sqlName("DT_LAST_UPDATE")}`;
const STAMP_VALUES = "@secUser, @appRole, @updatedAt";
const STAMP_SET = `${sqlName("ID_SECUSER")} = @secUser, ${sqlName("ID_APPROLE")} = @appRole, ${sqlName("DT_LAST_UPDATE")} = @updatedAt`;

export const applyImpersonation = async (
  appUserId: string,
  plan: ImpersonationPlan,
  owner: AppUserRowOwner,
  options: { readonly commit?: boolean } = {},
): Promise<ImpersonationWriteReport> => {
  const statements: string[] = [];
  const nothing =
    plan.targets.length === 0 && plan.debugUser.length === 0 && plan.identities.length === 0;
  if (nothing) {
    return {
      targets: [],
      debugUser: [],
      identities: [],
      statements,
      committed: false,
    };
  }

  const pool = await getPeopleNetWritePool();
  const transaction = createPeopleNetTransaction(pool);
  await transaction.begin();
  const updatedAt = new Date();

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

  const user = (request: PeopleNetRequest): void => {
    request.input("user", sql.VarChar(30), appUserId);
  };

  try {
    for (const operation of plan.targets) {
      if (operation.kind === "insert") {
        await run(
          `INSERT INTO ${TARGETS_TABLE} (${sqlName("ID_USER")}, ${sqlName("ID_IMPERSONATE_USER")}, ${STAMP_COLUMNS}) VALUES (@user, @target, ${STAMP_VALUES})`,
          (request) => {
            user(request);
            request.input("target", sql.VarChar(30), operation.appUserId);
            stamp(request);
          },
          `El alta del usuario suplantado ${operation.appUserId}`,
        );
        continue;
      }
      await run(
        `DELETE FROM ${TARGETS_TABLE} WHERE ${sqlName("ID_USER")} = @user AND ${sqlName("ID_IMPERSONATE_USER")} = @target`,
        (request) => {
          user(request);
          request.input("target", sql.VarChar(30), operation.appUserId);
        },
        `La baja del usuario suplantado ${operation.appUserId}`,
      );
    }

    for (const operation of plan.debugUser) {
      if (operation.kind === "insert") {
        await run(
          `INSERT INTO ${DEBUG_TABLE} (${sqlName("ID_USER")}, ${sqlName("ID_DEBUG_USER")}, ${STAMP_COLUMNS}) VALUES (@user, @debugUser, ${STAMP_VALUES})`,
          (request) => {
            user(request);
            request.input("debugUser", sql.VarChar(30), operation.debugUser);
            stamp(request);
          },
          `El alta del usuario de depuración ${operation.debugUser}`,
        );
        continue;
      }
      if (operation.kind === "update") {
        await run(
          `UPDATE ${DEBUG_TABLE} SET ${sqlName("ID_DEBUG_USER")} = @debugUser, ${STAMP_SET} WHERE ${sqlName("ID_USER")} = @user`,
          (request) => {
            user(request);
            request.input("debugUser", sql.VarChar(30), operation.debugUser);
            stamp(request);
          },
          `El cambio del usuario de depuración a ${operation.debugUser}`,
        );
        continue;
      }
      await run(
        `DELETE FROM ${DEBUG_TABLE} WHERE ${sqlName("ID_USER")} = @user`,
        user,
        "La baja del usuario de depuración",
      );
    }

    for (const operation of plan.identities) {
      if (operation.kind === "insert") {
        await run(
          `INSERT INTO ${IDENTITY_TABLE} (${sqlName("ID_DEBUG_USER")}, ${sqlName("ID_IMPERS_USER")}, ${sqlName("REASON")}, ${STAMP_COLUMNS}) VALUES (@debugUser, @impersonated, @reason, ${STAMP_VALUES})`,
          (request) => {
            request.input("debugUser", sql.VarChar(30), operation.row.debugUser);
            request.input("impersonated", sql.VarChar(30), operation.row.impersonatedUser);
            request.input("reason", sql.VarChar(255), operation.row.reason);
            stamp(request);
          },
          `El alta de la identidad de ${operation.row.debugUser}`,
        );
        continue;
      }
      if (operation.kind === "update") {
        await run(
          `UPDATE ${IDENTITY_TABLE} SET ${sqlName("ID_IMPERS_USER")} = @impersonated, ${sqlName("REASON")} = @reason, ${STAMP_SET} WHERE ${sqlName("ID_DEBUG_USER")} = @debugUser`,
          (request) => {
            request.input("debugUser", sql.VarChar(30), operation.row.debugUser);
            request.input("impersonated", sql.VarChar(30), operation.row.impersonatedUser);
            request.input("reason", sql.VarChar(255), operation.row.reason);
            stamp(request);
          },
          `El cambio de la identidad de ${operation.row.debugUser}`,
        );
        continue;
      }
      await run(
        `DELETE FROM ${IDENTITY_TABLE} WHERE ${sqlName("ID_DEBUG_USER")} = @debugUser`,
        (request) => {
          request.input("debugUser", sql.VarChar(30), operation.debugUser);
        },
        `La baja de la identidad de ${operation.debugUser}`,
      );
    }

    if (options.commit === true) {
      await transaction.commit();
      return {
        targets: plan.targets,
        debugUser: plan.debugUser,
        identities: plan.identities,
        statements,
        committed: true,
      };
    }
    await transaction.rollback();
    return {
      targets: plan.targets,
      debugUser: plan.debugUser,
      identities: plan.identities,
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
