import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type Db = PostgresJsDatabase<typeof schema>;

// Une seule instance, réutilisée entre les hot reloads en dev et les invocations serverless.
const g = globalThis as unknown as { arkDb?: Db };

/**
 * Renvoie le client DB, ou null si DATABASE_URL n'est pas configuré.
 * `prepare: false` garantit la compatibilité avec le pooler transactionnel de Neon Postgres.
 */
export function getDb(): Db | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return (g.arkDb ??= drizzle(postgres(url, { max: 5, prepare: false }), { schema }));
}

export * from "./schema";
export * from "./site-copy";

// Ré-exporte les opérateurs : les apps ne dépendent jamais de drizzle-orm directement
// (évite deux instances de drizzle-orm et des types incompatibles).
export { and, asc, desc, eq, gt, gte, inArray, isNull, lt, lte, ne, or, sql } from "drizzle-orm";
