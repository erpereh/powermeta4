import "server-only";

/**
 * Grabación de «Usuarios de aplicación»: ejecuta el `UPDATE` de
 * `M4RSC_APPUSER` que Meta4 hace al guardar la ficha, dentro de una única
 * transacción.
 *
 * - Modo **ensayo** (el de por defecto): la transacción termina siempre en
 *   `ROLLBACK`. Comprueba de verdad tipos, longitudes y restricciones sin
 *   dejar nada escrito.
 * - Modo **directo** (`META4_APP_USER_MODE=directo` y confirmación expresa):
 *   confirma la transacción solo si el `UPDATE` afectó exactamente a una fila.
 *
 * Solo se escriben las columnas del catálogo de `editable.ts` que cambian de
 * verdad, más el sello que pone la LDB (`ID_SECUSER`, `ID_APPROLE` y
 * `DT_LAST_UPDATE`). La contraseña y los dos conmutadores que en Meta4 son
 * acciones LN4 no se tocan.
 */
import sql from "mssql";

import { createPeopleNetTransaction, getPeopleNetWritePool } from "@/lib/peoplenet/client";
import type { PeopleNetRequest } from "@/lib/peoplenet/sql-surface";

import {
  appUserEditableField,
  type AppUserEditableField,
  type AppUserFieldValue,
} from "./editable";
import type { AppUserChange, AppUserWriteReport } from "./types";

export class AppUserWriteError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppUserWriteError";
  }
}

/** Columnas que pone la LDB en cada fila que escribe. */
const STAMP_COLUMNS = ["ID_SECUSER", "ID_APPROLE", "DT_LAST_UPDATE"] as const;

const IDENTIFIER = /^[A-Z][A-Z0-9_]*$/;

/** Nombre de columna entre corchetes, solo si es un identificador de Meta4. */
export const sqlName = (name: string): string => {
  if (!IDENTIFIER.test(name)) {
    throw new AppUserWriteError(`La grabación no puede usar el nombre ${name}.`);
  }
  return `[${name}]`;
};

export type AppUserRowOwner = { readonly secUser: string; readonly appRole: string };

const text = (value: unknown): string | null => {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value.toISOString();
  const trimmed = String(value).trim();
  return trimmed === "" ? null : trimmed;
};

/** Compara como texto: es la forma en que la ficha y el formulario lo ven. */
const sameValue = (current: unknown, next: AppUserFieldValue): boolean => {
  const before = text(current);
  if (before === null || next === null) return before === next;
  // Una columna de fecha llega como `Date` y el formulario como `yyyy-mm-dd`.
  if (before.length > next.length && before.startsWith(next)) return true;
  const beforeNumber = Number(before);
  const nextNumber = Number(next);
  if (Number.isFinite(beforeNumber) && Number.isFinite(nextNumber)) {
    return beforeNumber === nextNumber;
  }
  return before === next;
};

/**
 * Columnas que cambian de verdad respecto a la fila que acaba de leer el
 * servidor. Lo que no cambia no se escribe.
 */
export const appUserChanges = (
  current: Readonly<Record<string, unknown>>,
  values: ReadonlyMap<string, AppUserFieldValue>,
): readonly AppUserChange[] => {
  const changes: AppUserChange[] = [];
  for (const [column, next] of values) {
    const field = appUserEditableField(column);
    if (!field) continue;
    // Un campo derivado no es una columna: su regla ya puso las que toca.
    if (field.virtual === true) continue;
    if (sameValue(current[column], next)) continue;
    changes.push({ column, label: field.label, from: text(current[column]), to: next });
  }
  return changes;
};

/** Vincula un valor con el tipo SQL que le corresponde a su columna. */
export const bindAppUserValue = (
  request: PeopleNetRequest,
  name: string,
  field: AppUserEditableField,
  value: AppUserFieldValue,
): void => {
  if (value === null) {
    request.input(name, sql.VarChar(1), null);
    return;
  }
  switch (field.kind) {
    case "number":
    case "boolNumber":
      request.input(name, sql.Numeric(field.digits ?? 9, 0), Number(value));
      return;
    case "date":
    case "datetime":
      request.input(name, sql.DateTime, new Date(`${value.replace(" ", "T")}Z`));
      return;
    case "boolText":
      request.input(name, sql.VarChar(1), value);
      return;
    case "text":
    case "catalog":
      request.input(name, sql.VarChar(field.maxLength ?? 254), value);
  }
};

/**
 * Ejecuta el `UPDATE` en PeopleNet. Sin `commit` es un ensayo y la transacción
 * se deshace siempre.
 */
export const applyAppUserUpdate = async (
  appUserId: string,
  current: Readonly<Record<string, unknown>>,
  values: ReadonlyMap<string, AppUserFieldValue>,
  owner: AppUserRowOwner,
  options: { readonly commit?: boolean } = {},
): Promise<AppUserWriteReport> => {
  const changes = appUserChanges(current, values);
  if (changes.length === 0) {
    return { changes, affected: 0, committed: false, statement: "" };
  }

  const assignments: string[] = [];
  const pool = await getPeopleNetWritePool();
  const transaction = createPeopleNetTransaction(pool);
  await transaction.begin();
  const request = transaction.request();

  changes.forEach((change, index) => {
    const field = appUserEditableField(change.column);
    if (!field) throw new AppUserWriteError(`La columna ${change.column} no es editable.`);
    const name = `v${index}`;
    assignments.push(`${sqlName(change.column)} = @${name}`);
    bindAppUserValue(request, name, field, change.to);
  });

  assignments.push(`${sqlName(STAMP_COLUMNS[0])} = @secUser`);
  assignments.push(`${sqlName(STAMP_COLUMNS[1])} = @appRole`);
  assignments.push(`${sqlName(STAMP_COLUMNS[2])} = @updatedAt`);
  request.input("secUser", sql.VarChar(30), owner.secUser);
  request.input("appRole", sql.VarChar(30), owner.appRole);
  request.input("updatedAt", sql.DateTime, new Date());
  request.input("key", sql.VarChar(30), appUserId);

  const statement = `UPDATE M4RSC_APPUSER SET ${assignments.join(", ")} WHERE ${sqlName("ID_APP_USER")} = @key`;

  try {
    const result = await request.query(statement);
    const affected = result.rowsAffected[0] ?? 0;
    if (affected !== 1) {
      await transaction.rollback();
      throw new AppUserWriteError(
        `El cambio afectó a ${affected} filas en lugar de a una: no se ha grabado nada.`,
      );
    }
    if (options.commit === true) {
      await transaction.commit();
      return { changes, affected, committed: true, statement };
    }
    await transaction.rollback();
    return { changes, affected, committed: false, statement };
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
