import { demos as demosTable, desc, eq, getDb, projects as projectsTable } from "@ark/db";
import type { Lang } from "./i18n";

export type VisualKind = "keystone" | "wave" | "lattice" | "orbit";

export interface SiteProject {
  slug: string;
  code: string;
  title: string;
  year: string;
  category: Record<Lang, string>;
  summary: Record<Lang, string>;
  idea: Record<Lang, string>;
  craft: Record<Lang, string>;
  stack: string[];
  status: "live" | "building" | "archived";
  liveUrl?: string | null;
  repoUrl?: string | null;
  visual: VisualKind;
}

export interface SiteDemo {
  slug: string;
  code: string;
  title: string;
  kind: "embedded" | "external";
  runtime: string;
  summary: Record<Lang, string>;
  url?: string | null;
  status: "live" | "building";
}

export interface SiteNote {
  slug: string;
  date: string;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  readTime: string;
  body: Record<Lang, string[]>;
}

export interface SiteService {
  code: string;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
  deliverable: Record<Lang, string>;
}

export const FALLBACK_PROJECTS: SiteProject[] = [
  {
    slug: "keystone-engine",
    code: "01",
    title: "Keystone Engine",
    year: "2026",
    category: { en: "Web Application", fr: "Application Web" },
    summary: {
      en: "Spatial workspace for organizing references, code snippets, and builds without folders.",
      fr: "Espace spatial pour organiser références, extraits de code et chantiers sans dossiers.",
    },
    idea: {
      en: "Folders bury half-formed work. Keystone keeps visual references, architecture notes, and live code fragments on one dark infinite sheet.",
      fr: "Les dossiers enterrent le travail en cours. Keystone réunit références visuelles, notes d'architecture et extraits de code sur une même feuille sombre.",
    },
    craft: {
      en: "Built around a 60fps canvas renderer, local-first sync over Postgres, and zero modal clutter. Designed to feel like drafting paper under glass.",
      fr: "Construit autour d'un rendu canvas à 60fps, d'une synchro local-first sur Postgres et sans fenêtres superflues. Pensé comme du calque sous verre.",
    },
    stack: ["Next.js", "WebGL", "Postgres", "Drizzle"],
    status: "building",
    visual: "keystone",
  },
  {
    slug: "klang-field-synth",
    code: "02",
    title: "Klang — Field Synth",
    year: "2026",
    category: { en: "Interactive Tool", fr: "Outil Interactif" },
    summary: {
      en: "Browser-native granular texture synthesizer modeled after pocket hardware.",
      fr: "Synthétiseur granulaire natif navigateur, inspiré d'instruments de poche.",
    },
    idea: {
      en: "Sound design tools often feel like spreadsheets. Klang reduces synthesis to four tactile parameters and instant keyboard play.",
      fr: "Les outils de design sonore ressemblent souvent à des tableurs. Klang réduit la synthèse à quatre réglages tactiles jouables au clavier.",
    },
    craft: {
      en: "Custom WebAudio worklets with zero-latency rotary controls and deterministic patch export in 2KB JSON.",
      fr: "Worklets WebAudio sur mesure, réglages rotatifs sans latence et export de patchs déterministes en 2 Ko.",
    },
    stack: ["TypeScript", "WebAudio", "Canvas 2D"],
    status: "live",
    visual: "wave",
  },
  {
    slug: "trace-profiler",
    code: "03",
    title: "Trace",
    year: "2025",
    category: { en: "Developer Tool", fr: "Outil Développeur" },
    summary: {
      en: "Minimal latency profiler and request visualizer for distributed workers.",
      fr: "Profileur de latence minimal et visualiseur de requêtes pour workers distribués.",
    },
    idea: {
      en: "Observability dashboards drown real bottlenecks in rainbow charts. Trace shows only the critical path, in monochrome.",
      fr: "Les tableaux d'observabilité noient les vrais goulets dans des graphiques bariolés. Trace ne montre que le chemin critique, en monochrome.",
    },
    craft: {
      en: "Ingests OpenTelemetry spans into a compact Rust daemon and streams live flame timelines to a fast web console.",
      fr: "Ingère les spans OpenTelemetry via un démon Rust léger et diffuse des timelines en direct vers une console web rapide.",
    },
    stack: ["Rust", "WebSockets", "React"],
    status: "live",
    visual: "lattice",
  },
  {
    slug: "le-tour-motion",
    code: "04",
    title: "Le Tour — Motion Study",
    year: "2026",
    category: { en: "Identity & Motion", fr: "Identité & Mouvement" },
    summary: {
      en: "Procedural SVG kinetic system generated from a single arch radius.",
      fr: "Système cinétique SVG procédural généré à partir d'un seul rayon d'arche.",
    },
    idea: {
      en: "A mark should move by the same rule that drew it. Every Ark intro derives from the missing keystone geometry.",
      fr: "Un signe doit bouger selon la même règle qui l'a tracé. Chaque intro d'Ark découle de la géométrie de l'arche sans clé de voûte.",
    },
    craft: {
      en: "Zero keyframe bloat. Pure parametric SVG curves exported directly to web loops and transparent broadcast video.",
      fr: "Zéro surcharge d'images clés. Des courbes SVG paramétriques exportées directement en boucles web et vidéos transparentes.",
    },
    stack: ["SVG Math", "GLSL", "HyperFrames"],
    status: "live",
    visual: "orbit",
  },
];

export const FALLBACK_DEMOS: SiteDemo[] = [
  {
    slug: "arch-tension",
    code: "D-01",
    title: "Arch Tension Field",
    kind: "embedded",
    runtime: "Canvas 2D · 60fps",
    summary: {
      en: "Interactive force lines reacting to cursor gravity around the Ark keystone.",
      fr: "Lignes de tension réagissant à la gravité du curseur autour de la clé de voûte.",
    },
    status: "live",
  },
  {
    slug: "kinetic-header",
    code: "D-02",
    title: "Kinetic Instrument Bar",
    kind: "embedded",
    runtime: "SVG · RAF Inertia",
    summary: {
      en: "Icon-only mechanical navigation where every icon carries bespoke physics.",
      fr: "Navigation mécanique 100 % icônes où chaque signe possède sa propre physique.",
    },
    status: "live",
  },
  {
    slug: "nocturne-raymarcher",
    code: "D-03",
    title: "Nocturne Raymarcher",
    kind: "external",
    runtime: "WebGL2 · Fly.io",
    summary: {
      en: "Signed-distance architectural vault lit by a single moving aperture.",
      fr: "Voûte architecturale en raymarching éclairée par une seule fente mobile.",
    },
    status: "building",
  },
  {
    slug: "silent-diff",
    code: "D-04",
    title: "Silent Diff Engine",
    kind: "external",
    runtime: "Python · WebSocket",
    summary: {
      en: "Streaming semantic code reviewer hosted on an isolated container.",
      fr: "Analyseur sémantique de code en streaming hébergé sur conteneur isolé.",
    },
    status: "building",
  },
];

export const NOTES: SiteNote[] = [
  {
    slug: "why-the-keystone-is-missing",
    date: "2026.12",
    title: { en: "Why the keystone is missing", fr: "Pourquoi la clé de voûte manque" },
    excerpt: {
      en: "Tension holds an arch together. Leaving the center open keeps the work honest.",
      fr: "La tension fait tenir l'arche. Laisser le sommet ouvert garde le travail honnête.",
    },
    readTime: "3 min",
    body: {
      en: [
        "In stone architecture, the keystone locks the vault. Remove it and the structure should fail.",
        "In the Ark mark, the gap stays open on purpose. It is a reminder that craft is never finished — it holds only through precision and tension.",
        "What leaves the studio should carry that same restraint: nothing extra, nothing loose, every piece earning its place.",
      ],
      fr: [
        "En architecture de pierre, la clé de voûte verrouille l'arche. Sans elle, la structure devrait céder.",
        "Dans le signe d'Ark, le sommet reste ouvert volontairement. C'est un rappel que le travail ne tient que par sa précision et sa tension.",
        "Tout ce qui sort de l'atelier suit cette retenue : rien de superflu, rien de lâche, chaque pièce mérite sa place.",
      ],
    },
  },
  {
    slug: "interfaces-like-hardware",
    date: "2026.11",
    title: { en: "Interfaces that feel like hardware", fr: "Des interfaces qui répondent comme du matériel" },
    excerpt: {
      en: "Why a 140ms detent and real inertia beat every decorative parallax.",
      fr: "Pourquoi un cran de 140 ms et une vraie inertie valent mieux qu'un parallaxe décoratif.",
    },
    readTime: "4 min",
    body: {
      en: [
        "Good physical objects answer your hand immediately. A rotary encoder clicks. A fan blade coasts after you let go.",
        "Most web motion ignores physics. Elements fade uniformly without weight or memory.",
        "When every control has its own honest response — and stays quiet when untouched — minimalism stops feeling empty and starts feeling alive.",
      ],
      fr: [
        "Un bon objet physique répond immédiatement à la main. Un encodeur cranterait. Une pale continue de tourner sur son élan.",
        "La plupart des animations web ignorent la physique : tout apparaît en fondu, sans poids ni mémoire.",
        "Quand chaque commande a sa réponse propre — et reste silencieuse au repos — le minimalisme cesse d'être vide et devient vivant.",
      ],
    },
  },
  {
    slug: "discipline-of-one-red",
    date: "2026.10",
    title: { en: "The discipline of one accent color", fr: "La discipline d'une seule couleur d'accent" },
    excerpt: {
      en: "When red appears once per viewport, the eye knows immediately what is alive.",
      fr: "Quand le rouge n'apparaît qu'une fois par écran, l'œil sait tout de suite ce qui vit.",
    },
    readTime: "2 min",
    body: {
      en: [
        "Ink black carries the room. Off-white holds the text. Sand softens the coldness of pure grey.",
        "Ark red is reserved for a single point of attention: a live status indicator, a final period, an active signal.",
        "Use it twice and it becomes decoration. Use it once and it becomes a signature.",
      ],
      fr: [
        "Le noir encre porte l'espace. Le blanc cassé tient le texte. Le sable adoucit la froideur du gris pur.",
        "Le rouge Ark est réservé à un seul point d'attention : un voyant actif, un point final, un signal vivant.",
        "Utilisé deux fois, il devient décoratif. Utilisé une seule fois, il devient une signature.",
      ],
    },
  },
];

export const SERVICES: SiteService[] = [
  {
    code: "S-01",
    title: { en: "Product Engineering", fr: "Ingénierie Produit" },
    detail: {
      en: "Full-stack web apps built from zero to production. Next.js, TypeScript, Postgres, real-time systems.",
      fr: "Applications web complètes de zéro à la production. Next.js, TypeScript, Postgres, temps réel.",
    },
    deliverable: { en: "Shipped codebase", fr: "Code en production" },
  },
  {
    code: "S-02",
    title: { en: "Design Engineering & Motion", fr: "Design Engineering & Mouvement" },
    detail: {
      en: "High-craft interfaces, micro-interactions, custom SVG/WebGL instruments, and cohesive design systems.",
      fr: "Interfaces soignées, micro-interactions, instruments SVG/WebGL sur mesure et systèmes de design.",
    },
    deliverable: { en: "Interactive UI system", fr: "Système UI interactif" },
  },
  {
    code: "S-03",
    title: { en: "Prototypes & Technical Demos", fr: "Prototypes & Démos Techniques" },
    detail: {
      en: "Fast, working proof-of-concepts to test an idea, pitch investors, or launch a flagship feature.",
      fr: "Preuves de concept fonctionnelles pour valider une idée, convaincre ou lancer une fonction phare.",
    },
    deliverable: { en: "Live demo in 1–2 weeks", fr: "Démo live en 1–2 sem." },
  },
];

export const NOW_ITEMS: { date: string; text: Record<Lang, string> }[] = [
  {
    date: "2026.12",
    text: {
      en: "Building 4rk.app v2 on Next.js, Neon Postgres, and isolated demo containers.",
      fr: "Développement de 4rk.app v2 sur Next.js, Neon Postgres et conteneurs de démos isolés.",
    },
  },
  {
    date: "2026.12",
    text: {
      en: "Crafting bespoke kinetic icon systems and interactive hardware-inspired UI experiments.",
      fr: "Conception d'icônes cinétiques sur mesure et d'expériences UI inspirées du matériel.",
    },
  },
  {
    date: "2026.11",
    text: {
      en: "Refining Keystone Engine — local-first spatial workspace for builders.",
      fr: "Mise au point de Keystone Engine — espace spatial local-first pour bâtisseurs.",
    },
  },
];

const VISUALS: VisualKind[] = ["keystone", "wave", "lattice", "orbit"];

/**
 * Lit les projets depuis Postgres si DATABASE_URL est configuré et contient des lignes,
 * sinon retombe proprement sur les projets de démonstration.
 */
export async function getProjects(): Promise<SiteProject[]> {
  const db = getDb();
  if (!db) return FALLBACK_PROJECTS;
  try {
    const rows = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.status, "live"))
      .orderBy(desc(projectsTable.featured), projectsTable.sortOrder);
    if (rows.length === 0) return FALLBACK_PROJECTS;
    return rows.map((r, i) => ({
      slug: r.slug,
      code: String(i + 1).padStart(2, "0"),
      title: r.title,
      year: String((r.publishedAt ?? r.createdAt).getFullYear()),
      category: { en: "Project", fr: "Projet" },
      summary: { en: r.summary ?? "", fr: r.summary ?? "" },
      idea: { en: r.summary ?? "", fr: r.summary ?? "" },
      craft: { en: "", fr: "" },
      stack: [],
      status: r.status === "archived" ? "archived" : r.status === "building" ? "building" : "live",
      liveUrl: r.liveUrl,
      repoUrl: r.repoUrl,
      visual: VISUALS[i % VISUALS.length] ?? "keystone",
    }));
  } catch {
    return FALLBACK_PROJECTS;
  }
}

export async function getProjectBySlug(slug: string): Promise<SiteProject | null> {
  const list = await getProjects();
  return list.find((p) => p.slug === slug) ?? null;
}

export async function getDemos(): Promise<SiteDemo[]> {
  const db = getDb();
  if (!db) return FALLBACK_DEMOS;
  try {
    const rows = await db.select().from(demosTable).where(eq(demosTable.status, "live"));
    if (rows.length === 0) return FALLBACK_DEMOS;
    return rows.map((r, i) => ({
      slug: r.slug,
      code: `D-${String(i + 1).padStart(2, "0")}`,
      title: r.title,
      kind: r.kind,
      runtime: r.stack.join(" · ") || (r.kind === "external" ? "Container" : "Embedded"),
      summary: { en: r.summary ?? "", fr: r.summary ?? "" },
      url: r.url,
      status: r.status === "building" ? "building" : "live",
    }));
  } catch {
    return FALLBACK_DEMOS;
  }
}

export function getNoteBySlug(slug: string): SiteNote | null {
  return NOTES.find((n) => n.slug === slug) ?? null;
}
