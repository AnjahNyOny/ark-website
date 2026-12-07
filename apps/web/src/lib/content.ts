import { asc, demos as demosTable, getDb, inArray, projects as projectsTable } from "@ark/db";
import type { Lang } from "./i18n";

export type AppMarkId =
  | "alarobia"
  | "doobleo"
  | "henoy"
  | "jereo"
  | "sacred-timeline"
  | "madapoly"
  | "knighty"
  | "lalao";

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
  visual: AppMarkId;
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
  mark: AppMarkId;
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
    slug: "alarobia",
    code: "01",
    title: "Alarobia",
    year: "2026",
    category: { en: "E-Commerce · 3D", fr: "Boutique en ligne · 3D" },
    summary: {
      en: "Online store built for Madagascar — ariary pricing, Mobile Money, live 3D object customization.",
      fr: "Boutique en ligne conçue pour Madagascar — prix en ariary, Mobile Money et personnalisation 3D.",
    },
    idea: {
      en: "Local commerce deserves the same polish as global brands. Alarobia speaks French, English, and Malagasy, handles Mobile Money or cash on delivery, and lets buyers customize products before ordering.",
      fr: "Le commerce local mérite la même exigence que les grandes marques. Alarobia parle français, anglais et malgache, gère le Mobile Money ou le paiement à la livraison, et permet de personnaliser les objets avant commande.",
    },
    craft: {
      en: "Built on Next.js, Prisma, and next-intl with client-side background removal, 3D previewing, customer accounts, and a dedicated store back-office.",
      fr: "Développé avec Next.js, Prisma et next-intl, avec détourage d'image intégré, aperçu 3D, espace client et interface d'administration.",
    },
    stack: ["Next.js", "TypeScript", "Prisma", "next-intl"],
    status: "live",
    liveUrl: "https://alarobia.vercel.app",
    repoUrl: "https://github.com/AnjahNyOny/alarobia",
    visual: "alarobia",
  },
  {
    slug: "doobleo",
    code: "02",
    title: "Doobleo",
    year: "2026",
    category: { en: "Real-Time Audio · Video", fr: "Doublage Temps Réel" },
    summary: {
      en: "Collaborative film dubbing in real time — record live voices with friends and export the mixed video.",
      fr: "Doublage collaboratif en temps réel — enregistre tes voix entre amis et exporte la vidéo mixée.",
    },
    idea: {
      en: "Redub iconic film scenes together without touching a timeline editor. Join a room, record tracks live, and let the pipeline mix and render the final clip.",
      fr: "Redoubler des scènes cultes ensemble sans logiciel de montage. On rejoint une salle, on enregistre en direct, et le pipeline mixe et exporte la vidéo finale.",
    },
    craft: {
      en: "Built on Nuxt 3, Socket.io real-time rooms, WaveSurfer waveforms, Drizzle/Postgres, S3 presigned storage, and automated FFmpeg mixing.",
      fr: "Construit sur Nuxt 3, salons temps réel Socket.io, formes d'onde WaveSurfer, Drizzle/Postgres, stockage S3 et mixage FFmpeg automatisé.",
    },
    stack: ["Nuxt", "Socket.io", "FFmpeg", "Postgres"],
    status: "live",
    repoUrl: "https://github.com/AnjahNyOny/doobleo",
    visual: "doobleo",
  },
  {
    slug: "henoy",
    code: "03",
    title: "Henoy",
    year: "2026",
    category: { en: "Native Apple · Music", fr: "App Musicale · Apple" },
    summary: {
      en: "Personal native music player for iPhone and Mac — unified library, lyrics, zero server-side audio relay.",
      fr: "Lecteur musical natif pour iPhone et Mac — bibliothèque unifiée, paroles et lecture directe sur l'appareil.",
    },
    idea: {
      en: "Listening without feed fatigue or platform lock-in. Henoy keeps stream resolution strictly on-device with AVPlayer while syncing library metadata and lyrics cleanly.",
      fr: "Écouter sans fatigue algorithmique ni dépendance fermée. Henoy résout les flux uniquement sur l'appareil via AVPlayer tout en synchronisant bibliothèque et paroles.",
    },
    craft: {
      en: "Monorepo pairing a native Swift client with a frugal Node 26 + SQLite API engineered with strict API quota guards and minimal memory footprint.",
      fr: "Monorepo associant un client natif Swift à une API frugale en Node 26 et SQLite, conçue avec garde-fous de quotas et empreinte mémoire minimale.",
    },
    stack: ["Swift", "AVPlayer", "Node.js", "SQLite"],
    status: "building",
    visual: "henoy",
  },
  {
    slug: "jereo",
    code: "04",
    title: "Jereo",
    year: "2026",
    category: { en: "WebRTC · Watch Together", fr: "WebRTC · Cinéma à deux" },
    summary: {
      en: "Low-bandwidth peer-to-peer video call built to watch films together across long distances.",
      fr: "Appel vidéo pair-à-pair bas débit conçu pour regarder un film à deux à distance.",
    },
    idea: {
      en: "Standard video calls choke on modest laptops and metered 4G links. Jereo prioritizes clear image at minimal bitrate, Picture-in-Picture camera overlay, and live data-usage tracking.",
      fr: "Les appels classiques saturent sur matériel modeste et connexion 4G limitée. Jereo privilégie la netteté au plus bas débit, l'incrustation caméra Picture-in-Picture et le suivi de consommation en direct.",
    },
    craft: {
      en: "Custom WebRTC perfect negotiation in Vue 3, tuned Opus SDP parameters, Document Picture-in-Picture, real-time getStats telemetry, self-hosted Coturn TURN server, and Node WebSocket signaling.",
      fr: "Cœur WebRTC sur mesure en Vue 3 (perfect negotiation), réglage fin SDP Opus, Document Picture-in-Picture, télémétrie getStats en direct, relais Coturn auto-hébergé et signalisation Node WebSocket.",
    },
    stack: ["WebRTC", "Vue 3", "Node.js", "Coturn", "SQLite"],
    status: "live",
    visual: "jereo",
  },
  {
    slug: "sacred-timeline",
    code: "05",
    title: "Sacred Timeline",
    year: "2026",
    category: { en: "Tracker · Archive", fr: "Tracker · Archive" },
    summary: {
      en: "Progression tracker and watch-order archive built to prepare for Avengers: Doomsday.",
      fr: "Suivi de progression et archive chronologique pour préparer Avengers : Doomsday.",
    },
    idea: {
      en: "Dozens of films and series across eras make rewatching messy. Sacred Timeline turns the entire catalog into a focused, dark archive with persistent progression.",
      fr: "Des dizaines de films et séries rendent le visionnage confus. Sacred Timeline transforme le catalogue en archive sombre avec suivi de progression persistant.",
    },
    craft: {
      en: "Vue 3, TypeScript, Pinia state management, and Supabase persistence wrapped in a sharp tactical dark interface.",
      fr: "Vue 3, TypeScript, gestion d'état Pinia et persistance Supabase dans une interface sombre de type archive tactique.",
    },
    stack: ["Vue", "TypeScript", "Pinia", "Supabase"],
    status: "live",
    repoUrl: "https://github.com/AnjahNyOny/marvel",
    visual: "sacred-timeline",
  },
];

export const FALLBACK_DEMOS: SiteDemo[] = [
  {
    slug: "madapoly",
    code: "D-01",
    title: "Madapoly",
    kind: "external",
    runtime: "Web · Mobile · AI Bots",
    summary: {
      en: "Monopoly board game adapted to Madagascar with AI opponents.",
      fr: "Adaptation du Monopoly sur Madagascar avec bots intelligents.",
    },
    url: "https://madapoly.com",
    status: "live",
    mark: "madapoly",
  },
  {
    slug: "knighty",
    code: "D-02",
    title: "Knighty",
    kind: "external",
    runtime: "Godot · WebAssembly · Vercel",
    summary: {
      en: "2D pixel platformer built with Godot and exported to the web.",
      fr: "Jeu de plateforme 2D réalisé sous Godot et exporté pour le web.",
    },
    url: "https://knighty-alpha.vercel.app",
    status: "live",
    mark: "knighty",
  },
  {
    slug: "lalao",
    code: "D-03",
    title: "Lalao",
    kind: "external",
    runtime: "TypeScript · Multiplayer · Web",
    summary: {
      en: "Multiplayer mini-game room for 2 to 4 players, online or on local Wi-Fi.",
      fr: "Salle de mini-jeux multijoueur (2 à 4 joueurs), en ligne ou en réseau local.",
    },
    url: "https://lalao.anjahnyony.com",
    status: "live",
    mark: "lalao",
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
        "Un bon objet physique répond immédiatement à la main. Un encodeur crante. Une pale continue de tourner sur son élan.",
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
      en: "Rebuilding 4rk.app as a living workshop on Next.js, Neon Postgres, and isolated demo containers.",
      fr: "Refonte de 4rk.app en atelier vivant sur Next.js, Neon Postgres et conteneurs de démos isolés.",
    },
  },
  {
    date: "2026.12",
    text: {
      en: "Experimenting with motion tooling (motionLab) and native mobile craft.",
      fr: "Expérimentations autour du mouvement (motionLab) et du développement mobile natif.",
    },
  },
  {
    date: "2026.11",
    text: {
      en: "Iterating on Alarobia (3D customization), Henoy (native music), and Jereo (low-bandwidth WebRTC).",
      fr: "Itérations sur Alarobia (personnalisation 3D), Henoy (musique native) et Jereo (WebRTC bas débit).",
    },
  },
];

const PROJECT_MARKS: AppMarkId[] = ["alarobia", "doobleo", "henoy", "jereo", "sacred-timeline"];
const DEMO_MARKS: AppMarkId[] = ["madapoly", "knighty", "lalao"];

function pickMark(slug: string, fallbackList: AppMarkId[], index: number): AppMarkId {
  const all: AppMarkId[] = [...PROJECT_MARKS, ...DEMO_MARKS];
  if (all.includes(slug as AppMarkId)) return slug as AppMarkId;
  return fallbackList[index % fallbackList.length] ?? "alarobia";
}

/**
 * Lit les projets depuis Postgres si DATABASE_URL est configuré et contient des lignes,
 * sinon retombe proprement sur les projets réels issus de GitHub.
 */
export async function getProjects(): Promise<SiteProject[]> {
  const db = getDb();
  if (!db) return FALLBACK_PROJECTS;
  try {
    const rows = await db
      .select()
      .from(projectsTable)
      .where(inArray(projectsTable.status, ["live", "building"]))
      .orderBy(asc(projectsTable.sortOrder));
    if (rows.length === 0) return FALLBACK_PROJECTS;
    return rows.map((r, i) => ({
      slug: r.slug,
      code: String(i + 1).padStart(2, "0"),
      title: r.title,
      year: r.year,
      category: { en: r.categoryEn, fr: r.categoryFr },
      summary: { en: r.summaryEn, fr: r.summaryFr },
      idea: { en: r.ideaEn, fr: r.ideaFr },
      craft: { en: r.craftEn, fr: r.craftFr },
      stack: r.stack,
      status: r.status === "archived" ? "archived" : r.status === "building" ? "building" : "live",
      liveUrl: r.liveUrl,
      repoUrl: r.repoUrl,
      visual: pickMark(r.mark || r.slug, PROJECT_MARKS, i),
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
    const rows = await db
      .select()
      .from(demosTable)
      .where(inArray(demosTable.status, ["live", "building"]))
      .orderBy(asc(demosTable.sortOrder));
    if (rows.length === 0) return FALLBACK_DEMOS;
    return rows.map((r, i) => ({
      slug: r.slug,
      code: `D-${String(i + 1).padStart(2, "0")}`,
      title: r.title,
      kind: r.kind,
      runtime: r.runtime || r.stack.join(" · ") || (r.kind === "external" ? "Container" : "Embedded"),
      summary: { en: r.summaryEn, fr: r.summaryFr },
      url: r.url,
      status: r.status === "building" ? "building" : "live",
      mark: pickMark(r.mark || r.slug, DEMO_MARKS, i),
    }));
  } catch {
    return FALLBACK_DEMOS;
  }
}

export function getNoteBySlug(slug: string): SiteNote | null {
  return NOTES.find((n) => n.slug === slug) ?? null;
}
