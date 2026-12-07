import { DEFAULT_SITE_COPY } from "@ark/db/site-copy";

export const APP_MARK_IDS = [
  "alarobia",
  "doobleo",
  "henoy",
  "jereo",
  "sacred-timeline",
  "madapoly",
  "knighty",
  "lalao",
] as const;

export type AppMarkId = (typeof APP_MARK_IDS)[number];

export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: string): value is Lang {
  return value === "en" || value === "fr";
}

export type NavId =
  | "home"
  | "projects"
  | "demos"
  | "notes"
  | "now"
  | "services"
  | "about"
  | "contact";

export const NAV_ORDER: { id: NavId; num: string; path: string }[] = [
  { id: "home", num: "00", path: "" },
  { id: "projects", num: "01", path: "/projects" },
  { id: "demos", num: "02", path: "/demos" },
  { id: "notes", num: "03", path: "/notes" },
  { id: "now", num: "04", path: "/now" },
  { id: "services", num: "05", path: "/services" },
  { id: "about", num: "06", path: "/about" },
  { id: "contact", num: "07", path: "/contact" },
];

export const NAV_LABELS: Record<NavId, Record<Lang, string>> = {
  home: { en: "Home", fr: "Accueil" },
  projects: { en: "Projects", fr: "Projets" },
  demos: { en: "Demos", fr: "Démos" },
  notes: { en: "Notes", fr: "Notes" },
  now: { en: "Now", fr: "Maintenant" },
  services: { en: "Services", fr: "Services" },
  about: { en: "About", fr: "À propos" },
  contact: { en: "Contact", fr: "Contact" },
};

export const SOCIAL_ICON_KEYS = [
  "x",
  "instagram",
  "tiktok",
  "facebook",
  "pinterest",
  "github",
  "linkedin",
  "youtube",
  "dribbble",
  "globe",
  "mail",
  "custom",
] as const;

export type SocialIconKey = (typeof SOCIAL_ICON_KEYS)[number];

export const SOCIALS = [
  { id: "x", label: "X", href: "https://x.com/by4rk", iconKey: "x" as SocialIconKey },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/by4rk", iconKey: "instagram" as SocialIconKey },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@by4rk", iconKey: "tiktok" as SocialIconKey },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/by4rk", iconKey: "facebook" as SocialIconKey },
  { id: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/by4rk", iconKey: "pinterest" as SocialIconKey },
] as const;

export type SocialId = SocialIconKey;

export const STATUS_LABELS = {
  live: { en: "Shipped", fr: "Livré" },
  building: { en: "In progress", fr: "En chantier" },
  draft: { en: "Draft", fr: "Brouillon" },
  archived: { en: "Archive", fr: "Archive" },
} as const;

/** Fallback statique aligné sur DEFAULT_SITE_COPY (utilisé si la DB est indisponible). */
export const COPY = {
  tagline: DEFAULT_SITE_COPY.brand.tagline,
  eyebrow: DEFAULT_SITE_COPY.brand.eyebrow,
  whisperHint: DEFAULT_SITE_COPY.hero.whisperHint,
  manifesto: {
    en: DEFAULT_SITE_COPY.manifesto.en,
    fr: DEFAULT_SITE_COPY.manifesto.fr,
  },
  everywhere: DEFAULT_SITE_COPY.brand.everywhere,
  status: STATUS_LABELS,
  sections: DEFAULT_SITE_COPY.sections,
} as const;
