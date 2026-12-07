import { desc, eq, getDb, projects } from "@ark/db";

export const metadata = { title: "Projects" };
export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const db = getDb();
  const items = db
    ? await db.select().from(projects).where(eq(projects.status, "live")).orderBy(desc(projects.featured), projects.sortOrder)
    : [];

  return (
    <section className="page wrap">
      <h1>Projects</h1>
      <p className="mute">Shown when ready.</p>
      {items.length > 0 && (
        <ul className="list">
          {items.map((p) => (
            <li key={p.id}>
              <h2>{p.title}</h2>
              {p.summary && <p className="mute">{p.summary}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
