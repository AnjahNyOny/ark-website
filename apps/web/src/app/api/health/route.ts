import { getDb, sql } from "@ark/db";

export const dynamic = "force-dynamic";

/** GET /api/health — vérifie que l'app et la base répondent. */
export async function GET() {
  const db = getDb();
  if (!db) return Response.json({ ok: true, db: "not-configured" });
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, db: "up" });
  } catch {
    return Response.json({ ok: false, db: "down" }, { status: 503 });
  }
}
