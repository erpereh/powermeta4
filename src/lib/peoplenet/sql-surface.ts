/**
 * Superficie mínima de `mssql` que usa powermeta4. El pool real de SQL Server y
 * el espejo local del modo DEBUG (`src/lib/peoplenet/offline`) la cumplen los
 * dos, así que las lecturas y las escrituras se escriben una sola vez.
 */

export type PeopleNetResult<Row> = {
  readonly recordset: Row[];
  readonly rowsAffected: number[];
};

export interface PeopleNetRequest {
  input(name: string, type: unknown, value: unknown): PeopleNetRequest;
  query<Row = Record<string, unknown>>(statement: string): Promise<PeopleNetResult<Row>>;
}

export interface PeopleNetPool {
  request(): PeopleNetRequest;
  readonly connected: boolean;
  readonly connecting: boolean;
  close(): Promise<unknown>;
}

export interface PeopleNetTransaction {
  begin(isolationLevel?: unknown): Promise<unknown>;
  commit(): Promise<unknown>;
  rollback(): Promise<unknown>;
  request(): PeopleNetRequest;
}
