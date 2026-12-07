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

export const SOCIALS = [
  { label: "X", href: "https://x.com/by4rk" },
  { label: "Instagram", href: "https://www.instagram.com/by4rk" },
  { label: "GitHub", href: "https://github.com/AnjahNyOny" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
] as const;

export const COPY = {
  tagline: {
    en: "Built in silence.",
    fr: "Construit en silence.",
  },
  eyebrow: {
    en: "ARK · ANJAH RAKOTOVAO",
    fr: "ARK · ANJAH RAKOTOVAO",
  },
  whisperHint: {
    en: "Hover highlighted words. Scroll to read.",
    fr: "Survole les mots soulignés. Fais défiler pour lire.",
  },
  manifesto: {
    en: [
      "I speak little. I build.",
      "Every line of code, every pixel has a reason to exist.",
      "The superfluous disappears. What holds remains.",
      "What I show is what is built.",
    ],
    fr: [
      "Je parle peu. Je construis.",
      "Chaque ligne de code, chaque pixel a une raison d'être.",
      "Le superflu disparaît. Ce qui tient demeure.",
      "Ce que je montre, c'est ce que j'ai bâti.",
    ],
  },
  status: {
    live: { en: "Shipped", fr: "Livré" },
    building: { en: "In progress", fr: "En chantier" },
    draft: { en: "Draft", fr: "Brouillon" },
    archived: { en: "Archive", fr: "Archive" },
  },
  sections: {
    projects: {
      kicker: { en: "01 · Selected work", fr: "01 · Travaux choisis" },
      title: { en: "Projects", fr: "Projets" },
      sub: { en: "Shown when ready.", fr: "Montrés une fois prêts." },
      all: { en: "All projects →", fr: "Tous les projets →" },
      back: { en: "← All projects", fr: "← Tous les projets" },
      idea: { en: "The idea", fr: "L'idée" },
      craft: { en: "How it holds", fr: "Comment ça tient" },
    },
    demos: {
      kicker: { en: "02 · Live demos", fr: "02 · Démos vivantes" },
      title: { en: "Demos", fr: "Démos" },
      sub: { en: "Things that actually run.", fr: "Des pièces qui tournent vraiment." },
      all: { en: "Explore demos →", fr: "Explorer les démos →" },
      embedded: { en: "Embedded · In-site", fr: "Intégrée · Dans le site" },
      external: { en: "Standalone · Container", fr: "Autonome · Conteneur" },
    },
    notes: {
      kicker: { en: "03 / NOTES", fr: "03 / NOTES" },
      title: { en: "Field notes", fr: "Journal" },
      sub: { en: "Short thoughts on code, form, restraint.", fr: "Courtes notes sur le code, la forme, la retenue." },
      all: { en: "All notes →", fr: "Toutes les notes →" },
      back: { en: "← Field notes", fr: "← Journal" },
    },
    now: {
      kicker: { en: "04 / NOW", fr: "04 / MAINTENANT" },
      title: { en: "Now", fr: "En ce moment" },
      lead: {
        en: "Rebuilding 4rk.app as a living workshop. Shipping interactive demos across web, shaders, and small backend engines.",
        fr: "Refonte de 4rk.app en atelier vivant. Déploiement de démos interactives entre web, shaders et petits moteurs serveur.",
      },
      updated: { en: "Updated Dec 2026", fr: "Mis à jour déc. 2026" },
      logTitle: { en: "Current focus", fr: "Chantiers en cours" },
    },
    services: {
      kicker: { en: "05 / SERVICES", fr: "05 / SERVICES" },
      title: { en: "Work together", fr: "Travailler ensemble" },
      sub: { en: "Selective engagements. Direct execution.", fr: "Missions choisies. Exécution directe." },
      cta: { en: "Start a conversation →", fr: "Écrire pour un projet →" },
    },
    about: {
      kicker: { en: "06 / ABOUT", fr: "06 / À PROPOS" },
      title: { en: "About", fr: "À propos" },
      body: {
        en: "Ark is the studio of Anjah Rakotovao. Independent engineer and designer crafting durable web applications, bespoke interfaces, and technical prototypes. Everything shown here is built in silence until it holds.",
        fr: "Ark est l'atelier d'Anjah Rakotovao. Ingénieur et designer indépendant concevant des applications web durables, des interfaces sur mesure et des prototypes techniques. Tout ce qui est montré ici est construit en silence jusqu'à tenir.",
      },
    },
    contact: {
      kicker: { en: "07 / CONTACT", fr: "07 / CONTACT" },
      title: { en: "Write", fr: "Écrire" },
      sub: {
        en: "Short messages preferred. I reply when I have something useful to say.",
        fr: "Messages courts préférés. Je réponds quand j'ai quelque chose d'utile à dire.",
      },
      copied: { en: "Copied", fr: "Copié" },
      copyHint: { en: "Click to copy", fr: "Cliquer pour copier" },
    },
  },
} as const;
