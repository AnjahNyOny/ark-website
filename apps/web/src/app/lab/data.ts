export type Lang = "en" | "fr";

export type NavId =
  | "home"
  | "projects"
  | "demos"
  | "notes"
  | "now"
  | "services"
  | "about"
  | "contact";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  year: string;
  category: Record<Lang, string>;
  summary: Record<Lang, string>;
  detail: Record<Lang, string>;
  stack: string[];
  status: "live" | "building" | "archived";
  accent?: boolean;
  visual: "keystone" | "wave" | "lattice" | "orbit";
}

export interface DemoItem {
  id: string;
  code: string;
  title: string;
  kind: "embedded" | "external";
  runtime: string;
  summary: Record<Lang, string>;
  status: "live" | "building";
}

export interface NoteItem {
  id: string;
  date: string;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  readTime: string;
}

export interface ServiceItem {
  code: string;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
  deliverable: Record<Lang, string>;
}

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

export const COPY = {
  tagline: {
    en: "Built in silence.",
    fr: "Construit en silence.",
  },
  subline: {
    en: "Anjah Rakotovao, known as Ark. Software, tools, and interfaces shaped until they hold.",
    fr: "Anjah Rakotovao, connu sous le nom d'Ark. Logiciels, outils et interfaces façonnés jusqu'à tenir.",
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
  statusBuilding: {
    en: "Building",
    fr: "En chantier",
  },
  statusLive: {
    en: "Shipped",
    fr: "Livré",
  },
  statusArchived: {
    en: "Archive",
    fr: "Archive",
  },
  sections: {
    projects: {
      title: { en: "Selected work", fr: "Travaux choisis" },
      sub: { en: "Shown when ready.", fr: "Montrés une fois prêts." },
    },
    demos: {
      title: { en: "Live demos", fr: "Démos vivantes" },
      sub: { en: "Things that actually run.", fr: "Des pièces qui tournent vraiment." },
    },
    notes: {
      title: { en: "Field notes", fr: "Journal" },
      sub: { en: "Short thoughts on code, form, restraint.", fr: "Courtes notes sur le code, la forme, la retenue." },
    },
    now: {
      title: { en: "Now", fr: "En ce moment" },
      lead: {
        en: "Rebuilding 4rk.app as a living workshop. Shipping interactive demos across web, shaders, and small backend engines.",
        fr: "Refonte de 4rk.app en atelier vivant. Déploiement de démos interactives entre web, shaders et petits moteurs serveur.",
      },
      updated: { en: "Updated Dec 2026", fr: "Mis à jour déc. 2026" },
    },
    services: {
      title: { en: "Work together", fr: "Travailler ensemble" },
      sub: { en: "Selective engagements. Direct execution.", fr: "Missions choisies. Exécution directe." },
    },
    about: {
      title: { en: "About", fr: "À propos" },
      body: {
        en: "Ark is the studio of Anjah Rakotovao. Independent engineer and designer crafting durable web applications, bespoke interfaces, and technical prototypes. Based between Montreal and the quiet hours of the night.",
        fr: "Ark est l'atelier d'Anjah Rakotovao. Ingénieur et designer indépendant concevant des applications web durables, des interfaces sur mesure et des prototypes techniques. Entre Montréal et les heures calmes de la nuit.",
      },
    },
    contact: {
      title: { en: "Write", fr: "Écrire" },
      sub: { en: "Short messages preferred. I reply when I have something useful to say.", fr: "Messages courts préférés. Je réponds quand j'ai quelque chose d'utile à dire." },
      copied: { en: "Copied", fr: "Copié" },
      copyHint: { en: "Click to copy", fr: "Cliquer pour copier" },
    },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "vault-os",
    code: "01",
    title: "Keystone Engine",
    year: "2026",
    category: { en: "Web Application", fr: "Application Web" },
    summary: {
      en: "Spatial workspace for organizing references, code snippets, and builds without folders.",
      fr: "Espace spatial pour organiser références, extraits de code et chantiers sans dossiers.",
    },
    detail: {
      en: "Built around a 60fps canvas renderer, local-first sync over Postgres, and zero modal clutter. Designed to feel like drafting paper under glass.",
      fr: "Construit autour d'un rendu canvas à 60fps, d'une synchro local-first sur Postgres et sans fenêtres superflues. Pensé comme du calque sous verre.",
    },
    stack: ["Next.js", "WebGL", "Postgres", "Drizzle"],
    status: "building",
    accent: true,
    visual: "keystone",
  },
  {
    id: "monolith-audio",
    code: "02",
    title: "Klang — Field Synth",
    year: "2026",
    category: { en: "Interactive Tool", fr: "Outil Interactif" },
    summary: {
      en: "Browser-native granular texture synthesizer modeled after pocket hardware.",
      fr: "Synthétiseur granulaire natif navigateur, inspiré d'instruments de poche.",
    },
    detail: {
      en: "Custom WebAudio worklets with tactile rotary controls, keyboard-first operation, and deterministic patch export in 2KB JSON.",
      fr: "Worklets WebAudio sur mesure, potentiomètres tactiles, pilotage au clavier et export de patchs déterministes en 2 Ko.",
    },
    stack: ["TypeScript", "WebAudio", "Canvas 2D"],
    status: "live",
    visual: "wave",
  },
  {
    id: "trace-cli",
    code: "03",
    title: "Trace",
    year: "2025",
    category: { en: "Developer Tool", fr: "Outil Développeur" },
    summary: {
      en: "Minimal latency profiler and request visualizer for distributed workers.",
      fr: "Profileur de latence minimal et visualiseur de requêtes pour workers distribués.",
    },
    detail: {
      en: "Ingests OpenTelemetry spans into a compact Rust daemon and streams live flame timelines to a monochrome web console.",
      fr: "Ingère les spans OpenTelemetry via un démon Rust léger et diffuse des timelines en direct vers une console monochrome.",
    },
    stack: ["Rust", "WebSockets", "React"],
    status: "live",
    visual: "lattice",
  },
  {
    id: "stillness-reel",
    code: "04",
    title: "Le Tour — Motion Study",
    year: "2026",
    category: { en: "Identity & Motion", fr: "Identité & Mouvement" },
    summary: {
      en: "Procedural SVG kinetic system generated from a single arch radius.",
      fr: "Système cinétique SVG procédural généré à partir d'un seul rayon d'arche.",
    },
    detail: {
      en: "Zero keyframe bloat. Every transition is derived mathematically from the missing keystone geometry and exported straight to web and video.",
      fr: "Zéro surcharge d'images clés. Chaque transition découle mathématiquement de la géométrie de l'arche sans clé de voûte.",
    },
    stack: ["SVG Math", "GLSL", "HyperFrames"],
    status: "live",
    visual: "orbit",
  },
];

export const DEMOS: DemoItem[] = [
  {
    id: "arch-tension",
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
    id: "magnetic-dock",
    code: "D-02",
    title: "Spring Physics Dock",
    kind: "embedded",
    runtime: "React · Spring Math",
    summary: {
      en: "Zero-dependency Gaussian magnification bar with mechanical click detents.",
      fr: "Barre à grossissement gaussien sans dépendance, avec crans mécaniques au clic.",
    },
    status: "live",
  },
  {
    id: "realtime-shader",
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
    id: "ai-drafting",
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

export const NOTES: NoteItem[] = [
  {
    id: "missing-keystone",
    date: "2026.12",
    title: { en: "Why the keystone is missing", fr: "Pourquoi la clé de voûte manque" },
    excerpt: {
      en: "Tension holds an arch together. Leaving the center open keeps the work honest.",
      fr: "La tension fait tenir l'arche. Laisser le sommet ouvert garde le travail honnête.",
    },
    readTime: "3 min",
  },
  {
    id: "tactile-web",
    date: "2026.11",
    title: { en: "Interfaces that feel like hardware", fr: "Des interfaces qui répondent comme du matériel" },
    excerpt: {
      en: "Why a 140ms detent and real inertia beat every decorative parallax.",
      fr: "Pourquoi un cran de 140 ms et une vraie inertie valent mieux qu'un parallaxe décoratif.",
    },
    readTime: "4 min",
  },
  {
    id: "one-red-pixel",
    date: "2026.10",
    title: { en: "The discipline of one accent color", fr: "La discipline d'une seule couleur d'accent" },
    excerpt: {
      en: "When red appears once per viewport, the eye knows immediately what is alive.",
      fr: "Quand le rouge n'apparaît qu'une fois par écran, l'œil sait tout de suite ce qui vit.",
    },
    readTime: "2 min",
  },
];

export const SERVICES: ServiceItem[] = [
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
