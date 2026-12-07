import { config } from "dotenv";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema.ts";

config({ path: "../../.env" });

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquant — configure .env à la racine du projet.");
  process.exit(1);
}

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
    repoUrl: "https://github.com/AnjahNyOny/alarobia",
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
    repoUrl: "https://github.com/AnjahNyOny/doobleo",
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
    repoUrl: "https://github.com/AnjahNyOny/marvel",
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

async function main() {
  for (const p of INITIAL_PROJECTS) {
    await db
      .insert(schema.projects)
      .values(p)
      .onConflictDoUpdate({
        target: schema.projects.slug,
        set: {
          title: p.title,
          year: p.year,
          mark: p.mark,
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
          liveUrl: p.liveUrl,
          repoUrl: p.repoUrl,
          featured: p.featured,
          sortOrder: p.sortOrder,
          updatedAt: new Date(),
        },
      });
  }

  for (const d of INITIAL_DEMOS) {
    await db
      .insert(schema.demos)
      .values(d)
      .onConflictDoUpdate({
        target: schema.demos.slug,
        set: {
          title: d.title,
          mark: d.mark,
          runtime: d.runtime,
          summaryEn: d.summaryEn,
          summaryFr: d.summaryFr,
          kind: d.kind,
          url: d.url,
          stack: d.stack,
          status: d.status,
          sortOrder: d.sortOrder,
        },
      });
  }

  console.log(`Seed terminé : ${INITIAL_PROJECTS.length} projets, ${INITIAL_DEMOS.length} démos.`);
  await sql.end();
}

main().catch(async (err) => {
  console.error(err);
  await sql.end();
  process.exit(1);
});
