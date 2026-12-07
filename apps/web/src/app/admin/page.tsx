import {
  asc,
  DEFAULT_SITE_COPY,
  demos as demosTable,
  desc,
  eq,
  getDb,
  mergeSiteCopy,
  notes as notesTable,
  nowEntries as nowEntriesTable,
  projects as projectsTable,
  services as servicesTable,
  siteSettings as siteSettingsTable,
  socialLinks as socialLinksTable,
} from "@ark/db";
import { requireAdminPage } from "@/lib/admin-auth";
import { AdminShell } from "./components/AdminShell";
import type { AdminInitialData } from "./types";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await requireAdminPage();
  const db = getDb();

  let initialData: AdminInitialData = {
    adminEmail: session.email,
    projects: [],
    demos: [],
    notes: [],
    nowEntries: [],
    services: [],
    socialLinks: [],
    siteSettings: DEFAULT_SITE_COPY,
  };

  if (db) {
    const [projects, demos, notes, nowEntries, services, socialLinks, settingsRows] = await Promise.all([
      db.select().from(projectsTable).orderBy(asc(projectsTable.sortOrder), asc(projectsTable.createdAt)),
      db.select().from(demosTable).orderBy(asc(demosTable.sortOrder), asc(demosTable.createdAt)),
      db.select().from(notesTable).orderBy(asc(notesTable.sortOrder), desc(notesTable.createdAt)),
      db.select().from(nowEntriesTable).orderBy(asc(nowEntriesTable.sortOrder), desc(nowEntriesTable.createdAt)),
      db.select().from(servicesTable).orderBy(asc(servicesTable.sortOrder), asc(servicesTable.createdAt)),
      db.select().from(socialLinksTable).orderBy(asc(socialLinksTable.sortOrder), asc(socialLinksTable.createdAt)),
      db.select().from(siteSettingsTable).where(eq(siteSettingsTable.id, "default")).limit(1),
    ]);

    initialData = {
      adminEmail: session.email,
      projects: projects.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        year: p.year,
        mark: p.mark,
        iconSvg: p.iconSvg,
        categoryEn: p.categoryEn,
        categoryFr: p.categoryFr,
        summaryEn: p.summaryEn,
        summaryFr: p.summaryFr,
        ideaEn: p.ideaEn,
        ideaFr: p.ideaFr,
        craftEn: p.craftEn,
        craftFr: p.craftFr,
        stack: p.stack,
        status: p.status,
        coverUrl: p.coverUrl,
        repoUrl: p.repoUrl,
        liveUrl: p.liveUrl,
        featured: p.featured,
        sortOrder: p.sortOrder,
      })),
      demos: demos.map((d) => ({
        id: d.id,
        slug: d.slug,
        title: d.title,
        mark: d.mark,
        iconSvg: d.iconSvg,
        runtime: d.runtime,
        summaryEn: d.summaryEn,
        summaryFr: d.summaryFr,
        kind: d.kind,
        url: d.url,
        stack: d.stack,
        projectId: d.projectId,
        status: d.status,
        sortOrder: d.sortOrder,
      })),
      notes: notes.map((n) => ({
        id: n.id,
        slug: n.slug,
        dateLabel: n.dateLabel,
        readTime: n.readTime,
        titleEn: n.titleEn,
        titleFr: n.titleFr,
        excerptEn: n.excerptEn,
        excerptFr: n.excerptFr,
        bodyEn: n.bodyEn,
        bodyFr: n.bodyFr,
        status: n.status,
        sortOrder: n.sortOrder,
      })),
      nowEntries: nowEntries.map((e) => ({
        id: e.id,
        dateLabel: e.dateLabel,
        textEn: e.textEn,
        textFr: e.textFr,
        visible: e.visible,
        sortOrder: e.sortOrder,
      })),
      services: services.map((s) => ({
        id: s.id,
        code: s.code,
        titleEn: s.titleEn,
        titleFr: s.titleFr,
        detailEn: s.detailEn,
        detailFr: s.detailFr,
        deliverableEn: s.deliverableEn,
        deliverableFr: s.deliverableFr,
        visible: s.visible,
        sortOrder: s.sortOrder,
      })),
      socialLinks: socialLinks.map((s) => ({
        id: s.id,
        slug: s.slug,
        label: s.label,
        href: s.href,
        iconKey: s.iconKey,
        iconSvg: s.iconSvg,
        visible: s.visible,
        sortOrder: s.sortOrder,
      })),
      siteSettings: mergeSiteCopy(settingsRows[0]?.data),
    };
  }

  return <AdminShell initialData={initialData} />;
}
