import type { MetadataRoute } from "next";
import { LANGS, NAV_ORDER } from "@/lib/i18n";

const base = "https://4rk.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return LANGS.flatMap((lang) =>
    NAV_ORDER.map(({ path }) => ({
      url: `${base}/${lang}${path}`,
      lastModified: now,
    })),
  );
}
