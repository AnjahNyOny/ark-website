import { demos, eq, getDb } from "@ark/db";

export const metadata = { title: "Demos" };
export const dynamic = "force-dynamic";

export default async function DemosPage() {
  const db = getDb();
  const items = db ? await db.select().from(demos).where(eq(demos.status, "live")) : [];

  return (
    <section className="page wrap">
      <h1>Demos</h1>
      <p className="mute">Things that run.</p>
      {items.length > 0 && (
        <ul className="list">
          {items.map((d) => (
            <li key={d.id}>
              <a href={d.kind === "external" && d.url ? d.url : `/demos/${d.slug}`}>
                <h2>{d.title}</h2>
              </a>
              {d.summary && <p className="mute">{d.summary}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
