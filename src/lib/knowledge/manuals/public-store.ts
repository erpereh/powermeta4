import type { DatabaseSync } from "node:sqlite";

export function hasPublicIndex(database: DatabaseSync) {
  return Boolean(database.prepare("SELECT 1 FROM sqlite_schema WHERE name='public_files'").get());
}

export function createPublicIndex(database: DatabaseSync) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS public_files (
      id TEXT PRIMARY KEY, document TEXT NOT NULL, route TEXT NOT NULL, sha TEXT NOT NULL,
      category TEXT NOT NULL, format TEXT NOT NULL, territory TEXT, published TEXT, effective TEXT,
      updated TEXT, validity TEXT, representation TEXT NOT NULL, identifier TEXT,
      authority TEXT NOT NULL, title TEXT NOT NULL, type TEXT NOT NULL,
      official_url TEXT NOT NULL, archived_url TEXT, notice TEXT,
      external INTEGER NOT NULL CHECK(external IN (0,1)),
      state TEXT NOT NULL CHECK(state IN ('indexed','equivalent','excluded','pending','error')),
      reason TEXT NOT NULL, metadata TEXT NOT NULL,
      UNIQUE(document, route)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS public_document ON public_files(document, representation, state);
    CREATE TABLE IF NOT EXISTS public_passages (
      id INTEGER PRIMARY KEY, file TEXT NOT NULL REFERENCES public_files(id) ON DELETE CASCADE,
      position INTEGER NOT NULL, label TEXT NOT NULL, url TEXT NOT NULL,
      valid_from TEXT, valid_until TEXT, version TEXT, body TEXT NOT NULL, embedding_hash TEXT,
      UNIQUE(file, position)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS public_passage_hash ON public_passages(embedding_hash);
    CREATE VIRTUAL TABLE IF NOT EXISTS public_search USING fts5(
      body, label, title, codes, tokenize = 'unicode61 remove_diacritics 2'
    );
    CREATE TRIGGER IF NOT EXISTS remove_public_search AFTER DELETE ON public_passages BEGIN
      DELETE FROM public_search WHERE rowid = old.id;
    END;
  `);
}

export function publicIndexStatus(database: DatabaseSync) {
  if (!hasPublicIndex(database)) return undefined;
  const files = `SELECT route, format, max(CASE state
    WHEN 'indexed' THEN 5 WHEN 'equivalent' THEN 4 WHEN 'error' THEN 3
    WHEN 'pending' THEN 2 ELSE 1 END) AS state FROM public_files GROUP BY route`;
  const state =
    "CASE state WHEN 5 THEN 'indexed' WHEN 4 THEN 'equivalent' WHEN 3 THEN 'error' WHEN 2 THEN 'pending' ELSE 'excluded' END";
  return {
    files: database
      .prepare(
        `SELECT ${state} AS state, count(*) AS count FROM (${files}) GROUP BY state ORDER BY state`,
      )
      .all(),
    documents: database
      .prepare(`
      SELECT category, ${state} AS state, count(*) AS count FROM (
        SELECT document, category, max(CASE state WHEN 'indexed' THEN 5 WHEN 'equivalent' THEN 4
          WHEN 'error' THEN 3 WHEN 'pending' THEN 2 ELSE 1 END) AS state FROM public_files GROUP BY document
      ) GROUP BY category, state ORDER BY category, state
    `)
      .all(),
    formats: database
      .prepare(
        `SELECT format, ${state} AS state, count(*) AS count FROM (${files}) GROUP BY format, state ORDER BY format, state`,
      )
      .all(),
    reasons: database
      .prepare(
        `SELECT state, reason, format, count(DISTINCT route) AS count FROM public_files WHERE state <> 'indexed' GROUP BY state, reason, format ORDER BY state, reason, format`,
      )
      .all(),
    totals: database
      .prepare(`
      SELECT (SELECT count(DISTINCT route) FROM public_files) AS files,
        (SELECT count(DISTINCT document) FROM public_files) AS documents,
        (SELECT count(*) FROM public_passages) AS passages,
        (SELECT count(DISTINCT route) FROM public_files WHERE state='indexed' AND external=0) AS localOnly,
        (SELECT count(*) FROM public_files WHERE state='error') AS errors,
        (SELECT count(*) FROM public_passages WHERE embedding_hash IS NOT NULL) AS eligible,
        (SELECT count(*) FROM public_passages WHERE embedding_hash IN (SELECT hash FROM vectors)) AS vectorized,
        (SELECT count(*) FROM public_passages WHERE embedding_hash IN (SELECT hash FROM screened_vectors)) AS screened
    `)
      .get(),
  };
}

export function publicVectorsSql(database: DatabaseSync) {
  return hasPublicIndex(database)
    ? "UNION ALL SELECT p.id, p.embedding_hash, f.title, coalesce(p.version, f.updated, f.published, '') AS release, p.label AS section, p.body AS text FROM public_passages p JOIN public_files f ON f.id=p.file WHERE f.external=1"
    : "";
}
