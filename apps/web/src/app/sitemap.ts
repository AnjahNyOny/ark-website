import type { MetadataRoute } from "next";
import { getNotes, getProjects } from "@/lib/content";
import { LANGS, NAV_ORDER } from "@/lib/i18n";

const base = "https://4rk.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [projects, notes] = await Promise.all([getProjects(), getNotes()]);

  const staticEntries = LANGS.flatMap((lang) =>
    NAV_ORDER.map(({ path }) => ({
      url: `${base}/${lang}${path}`,
      lastModified: now,
    })),
  );

  const projectEntries = LANGS.flatMap((lang) =>
    projects.map((p) => ({
      url: `${base}/${lang}/projects/${p.slug}`,
      lastModified: now,
    })),
  );

  const noteEntries = LANGS.flatMap((lang) =>
    notes.map((n) => ({
      url: `${base}/${lang}/notes/${n.slug}`,
      lastModified: now,
    })),
  );

  return [...staticEntries, ...projectEntries, ...noteEntries];
}
