import type { MetadataRoute } from "next";

const base = "https://4rk.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/demos"].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
