import { config } from "dotenv";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema.ts";
import { DEFAULT_SITE_COPY } from "./site-copy.ts";

config({ path: "../../.env" });

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquant — configure .env à la racine du projet.");
  process.exit(1);
}

const force = process.argv.includes("--force");

const sql = postgres(url, { max: 1, prepare: false });
const db = drizzle(sql, { schema });

const INITIAL_PROJECTS = [
  {
    slug: "alarobia",
    title: "Alarobia",
    year: "2026",
    mark: "alarobia",
    categoryEn: "E-Commerce · 3D",
    categoryFr: "Boutique en ligne · 3D",
    summaryEn: "Online store built for Madagascar — ariary pricing, Mobile Money, live 3D object customization.",
    summaryFr: "Boutique en ligne conçue pour Madagascar — prix en ariary, Mobile Money et personnalisation 3D.",
    ideaEn:
      "Local commerce deserves the same polish as global brands. Alarobia speaks French, English, and Malagasy, handles Mobile Money or cash on delivery, and lets buyers customize products before ordering.",
    ideaFr:
      "Le commerce local mérite la même exigence que les grandes marques. Alarobia parle français, anglais et malgache, gère le Mobile Money ou le paiement à la livraison, et permet de personnaliser les objets avant commande.",
    craftEn:
      "Built on Next.js, Prisma, and next-intl with client-side background removal, 3D previewing, customer accounts, and a dedicated store back-office.",
    craftFr:
      "Développé avec Next.js, Prisma et next-intl, avec détourage d'image intégré, aperçu 3D, espace client et interface d'administration.",
    stack: ["Next.js", "TypeScript", "Prisma", "next-intl"],
    status: "live" as const,
    liveUrl: "https://alarobia.vercel.app",
    repoUrl: null,
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "doobleo",
    title: "Doobleo",
    year: "2026",
    mark: "doobleo",
    categoryEn: "Real-Time Audio · Video",
    categoryFr: "Doublage Temps Réel",
    summaryEn: "Collaborative film dubbing in real time — record live voices with friends and export the mixed video.",
    summaryFr: "Doublage collaboratif en temps réel — enregistre tes voix entre amis et exporte la vidéo mixée.",
    ideaEn:
      "Redub iconic film scenes together without touching a timeline editor. Join a room, record tracks live, and let the pipeline mix and render the final clip.",
    ideaFr:
      "Redoubler des scènes cultes ensemble sans logiciel de montage. On rejoint une salle, on enregistre en direct, et le pipeline mixe et exporte la vidéo finale.",
    craftEn:
      "Built on Nuxt 3, Socket.io real-time rooms, WaveSurfer waveforms, Drizzle/Postgres, S3 presigned storage, and automated FFmpeg mixing.",
    craftFr:
      "Construit sur Nuxt 3, salons temps réel Socket.io, formes d'onde WaveSurfer, Drizzle/Postgres, stockage S3 et mixage FFmpeg automatisé.",
    stack: ["Nuxt", "Socket.io", "FFmpeg", "Postgres"],
    status: "live" as const,
    liveUrl: null,
    repoUrl: null,
    featured: true,
    sortOrder: 2,
  },
  {
    slug: "henoy",
    title: "Henoy",
    year: "2026",
    mark: "henoy",
    categoryEn: "Native Apple · Music",
    categoryFr: "App Musicale · Apple",
    summaryEn: "Personal native music player for iPhone and Mac — unified library, lyrics, zero server-side audio relay.",
    summaryFr: "Lecteur musical natif pour iPhone et Mac — bibliothèque unifiée, paroles et lecture directe sur l'appareil.",
    ideaEn:
      "Listening without feed fatigue or platform lock-in. Henoy keeps stream resolution strictly on-device with AVPlayer while syncing library metadata and lyrics cleanly.",
    ideaFr:
      "Écouter sans fatigue algorithmique ni dépendance fermée. Henoy résout les flux uniquement sur l'appareil via AVPlayer tout en synchronisant bibliothèque et paroles.",
    craftEn:
      "Monorepo pairing a native Swift client with a frugal Node 26 + SQLite API engineered with strict API quota guards and minimal memory footprint.",
    craftFr:
      "Monorepo associant un client natif Swift à une API frugale en Node 26 et SQLite, conçue avec garde-fous de quotas et empreinte mémoire minimale.",
    stack: ["Swift", "AVPlayer", "Node.js", "SQLite"],
    status: "building" as const,
    liveUrl: null,
    repoUrl: null,
    featured: true,
    sortOrder: 3,
  },
  {
    slug: "jereo",
    title: "Jereo",
    year: "2026",
    mark: "jereo",
    categoryEn: "WebRTC · Watch Together",
    categoryFr: "WebRTC · Cinéma à deux",
    summaryEn: "Low-bandwidth peer-to-peer video call built to watch films together across long distances.",
    summaryFr: "Appel vidéo pair-à-pair bas débit conçu pour regarder un film à deux à distance.",
    ideaEn:
      "Standard video calls choke on modest laptops and metered 4G links. Jereo prioritizes clear image at minimal bitrate, Picture-in-Picture camera overlay, and live data-usage tracking.",
    ideaFr:
      "Les appels classiques saturent sur matériel modeste et connexion 4G limitée. Jereo privilégie la netteté au plus bas débit, l'incrustation caméra Picture-in-Picture et le suivi de consommation en direct.",
    craftEn:
      "Custom WebRTC perfect negotiation in Vue 3, tuned Opus SDP parameters, Document Picture-in-Picture, real-time getStats telemetry, self-hosted Coturn TURN server, and Node WebSocket signaling.",
    craftFr:
      "Cœur WebRTC sur mesure en Vue 3 (perfect negotiation), réglage fin SDP Opus, Document Picture-in-Picture, télémétrie getStats en direct, relais Coturn auto-hébergé et signalisation Node WebSocket.",
    stack: ["WebRTC", "Vue 3", "Node.js", "Coturn", "SQLite"],
    status: "live" as const,
    liveUrl: null,
    repoUrl: null,
    featured: true,
    sortOrder: 4,
  },
  {
    slug: "sacred-timeline",
    title: "Sacred Timeline",
    year: "2026",
    mark: "sacred-timeline",
    categoryEn: "Tracker · Archive",
    categoryFr: "Tracker · Archive",
    summaryEn: "Progression tracker and watch-order archive built to prepare for Avengers: Doomsday.",
    summaryFr: "Suivi de progression et archive chronologique pour préparer Avengers : Doomsday.",
    ideaEn:
      "Dozens of films and series across eras make rewatching messy. Sacred Timeline turns the entire catalog into a focused, dark archive with persistent progression.",
    ideaFr:
      "Des dizaines de films et séries rendent le visionnage confus. Sacred Timeline transforme le catalogue en archive sombre avec suivi de progression persistant.",
    craftEn:
      "Vue 3, TypeScript, Pinia state management, and Supabase persistence wrapped in a sharp tactical dark interface.",
    craftFr:
      "Vue 3, TypeScript, gestion d'état Pinia et persistance Supabase dans une interface sombre de type archive tactique.",
    stack: ["Vue", "TypeScript", "Pinia", "Supabase"],
    status: "live" as const,
    liveUrl: null,
    repoUrl: null,
    featured: false,
    sortOrder: 5,
  },
];

const INITIAL_DEMOS = [
  {
    slug: "madapoly",
    title: "Madapoly",
    mark: "madapoly",
    runtime: "Web · Mobile · AI Bots",
    summaryEn: "Monopoly board game adapted to Madagascar with AI opponents.",
    summaryFr: "Adaptation du Monopoly sur Madagascar avec bots intelligents.",
    kind: "external" as const,
    url: "https://madapoly.com",
    stack: ["Web", "Mobile", "AI Bots"],
    status: "live" as const,
    sortOrder: 1,
  },
  {
    slug: "knighty",
    title: "Knighty",
    mark: "knighty",
    runtime: "Godot · WebAssembly · Vercel",
    summaryEn: "2D pixel platformer built with Godot and exported to the web.",
    summaryFr: "Jeu de plateforme 2D réalisé sous Godot et exporté pour le web.",
    kind: "external" as const,
    url: "https://knighty-alpha.vercel.app",
    stack: ["Godot", "WebAssembly", "Vercel"],
    status: "live" as const,
    sortOrder: 2,
  },
  {
    slug: "lalao",
    title: "Lalao",
    mark: "lalao",
    runtime: "TypeScript · Multiplayer · Web",
    summaryEn: "Multiplayer mini-game room for 2 to 4 players, online or on local Wi-Fi.",
    summaryFr: "Salle de mini-jeux multijoueur (2 à 4 joueurs), en ligne ou en réseau local.",
    kind: "external" as const,
    url: "https://lalao.anjahnyony.com",
    stack: ["TypeScript", "Multiplayer", "Web"],
    status: "live" as const,
    sortOrder: 3,
  },
];

const INITIAL_NOTES = [
  {
    slug: "why-the-keystone-is-missing",
    dateLabel: "2026.12",
    readTime: "3 min",
    titleEn: "Why the keystone is missing",
    titleFr: "Pourquoi la clé de voûte manque",
    excerptEn: "Tension holds an arch together. Leaving the center open keeps the work honest.",
    excerptFr: "La tension fait tenir l'arche. Laisser le sommet ouvert garde le travail honnête.",
    bodyEn: [
      "In stone architecture, the keystone locks the vault. Remove it and the structure should fail.",
      "In the Ark mark, the gap stays open on purpose. It is a reminder that craft is never finished — it holds only through precision and tension.",
      "What leaves the studio should carry that same restraint: nothing extra, nothing loose, every piece earning its place.",
    ].join("\n\n"),
    bodyFr: [
      "En architecture de pierre, la clé de voûte verrouille l'arche. Sans elle, la structure devrait céder.",
      "Dans le signe d'Ark, le sommet reste ouvert volontairement. C'est un rappel que le travail ne tient que par sa précision et sa tension.",
      "Tout ce qui sort de l'atelier suit cette retenue : rien de superflu, rien de lâche, chaque pièce mérite sa place.",
    ].join("\n\n"),
    status: "live" as const,
    sortOrder: 1,
  },
  {
    slug: "interfaces-like-hardware",
    dateLabel: "2026.11",
    readTime: "4 min",
    titleEn: "Interfaces that feel like hardware",
    titleFr: "Des interfaces qui répondent comme du matériel",
    excerptEn: "Why a 140ms detent and real inertia beat every decorative parallax.",
    excerptFr: "Pourquoi un cran de 140 ms et une vraie inertie valent mieux qu'un parallaxe décoratif.",
    bodyEn: [
      "Good physical objects answer your hand immediately. A rotary encoder clicks. A fan blade coasts after you let go.",
      "Most web motion ignores physics. Elements fade uniformly without weight or memory.",
      "When every control has its own honest response — and stays quiet when untouched — minimalism stops feeling empty and starts feeling alive.",
    ].join("\n\n"),
    bodyFr: [
      "Un bon objet physique répond immédiatement à la main. Un encodeur crante. Une pale continue de tourner sur son élan.",
      "La plupart des animations web ignorent la physique : tout apparaît en fondu, sans poids ni mémoire.",
      "Quand chaque commande a sa réponse propre — et reste silencieuse au repos — le minimalisme cesse d'être vide et devient vivant.",
    ].join("\n\n"),
    status: "live" as const,
    sortOrder: 2,
  },
  {
    slug: "discipline-of-one-red",
    dateLabel: "2026.10",
    readTime: "2 min",
    titleEn: "The discipline of one accent color",
    titleFr: "La discipline d'une seule couleur d'accent",
    excerptEn: "When red appears once per viewport, the eye knows immediately what is alive.",
    excerptFr: "Quand le rouge n'apparaît qu'une fois par écran, l'œil sait tout de suite ce qui vit.",
    bodyEn: [
      "Ink black carries the room. Off-white holds the text. Sand softens the coldness of pure grey.",
      "Ark red is reserved for a single point of attention: a live status indicator, a final period, an active signal.",
      "Use it twice and it becomes decoration. Use it once and it becomes a signature.",
    ].join("\n\n"),
    bodyFr: [
      "Le noir encre porte l'espace. Le blanc cassé tient le texte. Le sable adoucit la froideur du gris pur.",
      "Le rouge Ark est réservé à un seul point d'attention : un voyant actif, un point final, un signal vivant.",
      "Utilisé deux fois, il devient décoratif. Utilisé une seule fois, il devient une signature.",
    ].join("\n\n"),
    status: "live" as const,
    sortOrder: 3,
  },
];

const INITIAL_NOW_ENTRIES = [
  {
    dateLabel: "2026.12",
    textEn: "Rebuilding 4rk.app as a living workshop on Next.js, Neon Postgres, and isolated demo containers.",
    textFr: "Refonte de 4rk.app en atelier vivant sur Next.js, Neon Postgres et conteneurs de démos isolés.",
    visible: true,
    sortOrder: 1,
  },
  {
    dateLabel: "2026.12",
    textEn: "Experimenting with motion tooling (motionLab) and native mobile craft.",
    textFr: "Expérimentations autour du mouvement (motionLab) et du développement mobile natif.",
    visible: true,
    sortOrder: 2,
  },
  {
    dateLabel: "2026.11",
    textEn: "Iterating on Alarobia (3D customization), Henoy (native music), and Jereo (low-bandwidth WebRTC).",
    textFr: "Itérations sur Alarobia (personnalisation 3D), Henoy (musique native) et Jereo (WebRTC bas débit).",
    visible: true,
    sortOrder: 3,
  },
];

const INITIAL_SERVICES = [
  {
    code: "S-01",
    titleEn: "Product Engineering",
    titleFr: "Ingénierie Produit",
    detailEn: "Full-stack web apps built from zero to production. Next.js, TypeScript, Postgres, real-time systems.",
    detailFr: "Applications web complètes de zéro à la production. Next.js, TypeScript, Postgres, temps réel.",
    deliverableEn: "Shipped codebase",
    deliverableFr: "Code en production",
    visible: true,
    sortOrder: 1,
  },
  {
    code: "S-02",
    titleEn: "Design Engineering & Motion",
    titleFr: "Design Engineering & Mouvement",
    detailEn: "High-craft interfaces, micro-interactions, custom SVG/WebGL instruments, and cohesive design systems.",
    detailFr: "Interfaces soignées, micro-interactions, instruments SVG/WebGL sur mesure et systèmes de design.",
    deliverableEn: "Interactive UI system",
    deliverableFr: "Système UI interactif",
    visible: true,
    sortOrder: 2,
  },
  {
    code: "S-03",
    titleEn: "Prototypes & Technical Demos",
    titleFr: "Prototypes & Démos Techniques",
    detailEn: "Fast, working proof-of-concepts to test an idea, pitch investors, or launch a flagship feature.",
    detailFr: "Preuves de concept fonctionnelles pour valider une idée, convaincre ou lancer une fonction phare.",
    deliverableEn: "Live demo in 1–2 weeks",
    deliverableFr: "Démo live en 1–2 sem.",
    visible: true,
    sortOrder: 3,
  },
];

const INITIAL_SOCIALS = [
  { slug: "x", label: "X", href: "https://x.com/by4rk", iconKey: "x", visible: true, sortOrder: 1 },
  { slug: "instagram", label: "Instagram", href: "https://www.instagram.com/by4rk", iconKey: "instagram", visible: true, sortOrder: 2 },
  { slug: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@by4rk", iconKey: "tiktok", visible: true, sortOrder: 3 },
  { slug: "facebook", label: "Facebook", href: "https://www.facebook.com/by4rk", iconKey: "facebook", visible: true, sortOrder: 4 },
  { slug: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/by4rk", iconKey: "pinterest", visible: true, sortOrder: 5 },
];

async function main() {
  for (const p of INITIAL_PROJECTS) {
    const query = db.insert(schema.projects).values(p);
    if (force) {
      await query.onConflictDoUpdate({
        target: schema.projects.slug,
        set: { ...p, updatedAt: new Date() },
      });
    } else {
      await query.onConflictDoNothing({ target: schema.projects.slug });
    }
  }

  for (const d of INITIAL_DEMOS) {
    const query = db.insert(schema.demos).values(d);
    if (force) {
      await query.onConflictDoUpdate({
        target: schema.demos.slug,
        set: { ...d, updatedAt: new Date() },
      });
    } else {
      await query.onConflictDoNothing({ target: schema.demos.slug });
    }
  }

  for (const n of INITIAL_NOTES) {
    const query = db.insert(schema.notes).values(n);
    if (force) {
      await query.onConflictDoUpdate({
        target: schema.notes.slug,
        set: { ...n, updatedAt: new Date() },
      });
    } else {
      await query.onConflictDoNothing({ target: schema.notes.slug });
    }
  }

  const existingNow = await db.select({ id: schema.nowEntries.id }).from(schema.nowEntries).limit(1);
  if (existingNow.length === 0 || force) {
    if (force) await db.delete(schema.nowEntries);
    await db.insert(schema.nowEntries).values(INITIAL_NOW_ENTRIES);
  }

  const existingServices = await db.select({ id: schema.services.id }).from(schema.services).limit(1);
  if (existingServices.length === 0 || force) {
    if (force) await db.delete(schema.services);
    await db.insert(schema.services).values(INITIAL_SERVICES);
  }

  for (const s of INITIAL_SOCIALS) {
    const query = db.insert(schema.socialLinks).values(s);
    if (force) {
      await query.onConflictDoUpdate({
        target: schema.socialLinks.slug,
        set: { ...s, updatedAt: new Date() },
      });
    } else {
      await query.onConflictDoNothing({ target: schema.socialLinks.slug });
    }
  }

  const settingsQuery = db.insert(schema.siteSettings).values({
    id: "default",
    data: DEFAULT_SITE_COPY,
  });
  if (force) {
    await settingsQuery.onConflictDoUpdate({
      target: schema.siteSettings.id,
      set: { data: DEFAULT_SITE_COPY, updatedAt: new Date() },
    });
  } else {
    await settingsQuery.onConflictDoNothing({ target: schema.siteSettings.id });
  }

  console.log(
    `Seed terminé (${force ? "force" : "safe"}) : ${INITIAL_PROJECTS.length} projets, ${INITIAL_DEMOS.length} démos, ${INITIAL_NOTES.length} notes, ${INITIAL_NOW_ENTRIES.length} now, ${INITIAL_SERVICES.length} services, ${INITIAL_SOCIALS.length} réseaux, site_settings.`,
  );
  await sql.end();
}

main().catch(async (err) => {
  console.error(err);
  await sql.end();
  process.exit(1);
});
