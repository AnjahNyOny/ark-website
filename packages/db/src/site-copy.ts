export interface BilingualText {
  en: string;
  fr: string;
}

export interface SiteCopyData {
  brand: {
    name: string;
    domain: string;
    copyright: string;
    eyebrow: BilingualText;
    estLabel: string;
    tagline: BilingualText;
    everywhere: BilingualText;
  };
  hero: {
    /** Syntaxe [mot] pour les 3 mots-clés interactifs au survol (ex. "Shaping [software], [interfaces], ... in [silence].") */
    statement: BilingualText;
    whisperHint: BilingualText;
    floatLabels: [string, string, string];
  };
  manifesto: {
    en: string[];
    fr: string[];
    sandWords: string[];
  };
  sections: {
    projects: {
      kicker: BilingualText;
      title: BilingualText;
      sub: BilingualText;
      all: BilingualText;
      back: BilingualText;
      idea: BilingualText;
      craft: BilingualText;
    };
    demos: {
      kicker: BilingualText;
      title: BilingualText;
      sub: BilingualText;
      all: BilingualText;
      embedded: BilingualText;
      external: BilingualText;
    };
    notes: {
      kicker: BilingualText;
      title: BilingualText;
      sub: BilingualText;
      all: BilingualText;
      back: BilingualText;
    };
    now: {
      kicker: BilingualText;
      title: BilingualText;
      lead: BilingualText;
      updated: BilingualText;
      logTitle: BilingualText;
      moreLink: BilingualText;
    };
    services: {
      kicker: BilingualText;
      title: BilingualText;
      sub: BilingualText;
      cta: BilingualText;
    };
    about: {
      kicker: BilingualText;
      title: BilingualText;
      body: BilingualText;
      extraParagraphs: {
        en: string[];
        fr: string[];
      };
      moreLink: BilingualText;
    };
    contact: {
      kicker: BilingualText;
      title: BilingualText;
      sub: BilingualText;
      email: string;
      copied: BilingualText;
      copyHint: BilingualText;
    };
  };
}

export const DEFAULT_SITE_COPY: SiteCopyData = {
  brand: {
    name: "Ark",
    domain: "4rk.app",
    copyright: "© 2026 Ark",
    eyebrow: {
      en: "ARK · 4RK.APP",
      fr: "ARK · 4RK.APP",
    },
    estLabel: "EST. 2026",
    tagline: {
      en: "Built in silence.",
      fr: "Construit en silence.",
    },
    everywhere: {
      en: "@by4rk, everywhere.",
      fr: "@by4rk, partout.",
    },
  },
  hero: {
    statement: {
      en: "Shaping [software], [interfaces], and living tools — built in [silence].",
      fr: "Façonner des [logiciels], des [interfaces] et des outils vivants — construits en [silence].",
    },
    whisperHint: {
      en: "Hover highlighted words. Scroll to read.",
      fr: "Survole les mots soulignés. Fais défiler pour lire.",
    },
    floatLabels: ["01 · SYSTEMS & ENGINE", "02 · TACTILE FORM", "03 · MISSING KEYSTONE"],
  },
  manifesto: {
    en: ["Few words.", "Let the work speak.", "Only what holds."],
    fr: ["Peu de mots.", "Le travail parle.", "Seul ce qui tient."],
    sandWords: ["work", "holds", "travail", "tient"],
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
      sub: {
        en: "Short thoughts on code, form, restraint.",
        fr: "Courtes notes sur le code, la forme, la retenue.",
      },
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
      moreLink: { en: "Full log →", fr: "Journal complet →" },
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
        en: "Ark is an independent software and design workshop. Web applications, bespoke interfaces, and technical prototypes — shaped in silence until they hold.",
        fr: "Ark est un atelier indépendant de développement et de design. Applications web, interfaces sur mesure et prototypes techniques — façonnés en silence jusqu'à tenir.",
      },
      extraParagraphs: {
        en: [],
        fr: [],
      },
      moreLink: { en: "Read more →", fr: "En savoir plus →" },
    },
    contact: {
      kicker: { en: "07 / CONTACT", fr: "07 / CONTACT" },
      title: { en: "Write", fr: "Écrire" },
      sub: {
        en: "Short messages preferred. I reply when I have something useful to say.",
        fr: "Messages courts préférés. Je réponds quand j'ai quelque chose d'utile à dire.",
      },
      email: "contact@4rk.app",
      copied: { en: "Copied", fr: "Copié" },
      copyHint: { en: "Click to copy", fr: "Cliquer pour copier" },
    },
  },
};

function mergeBilingual(
  base: BilingualText,
  override?: Partial<BilingualText> | null,
): BilingualText {
  return {
    en: typeof override?.en === "string" && override.en.length > 0 ? override.en : base.en,
    fr: typeof override?.fr === "string" && override.fr.length > 0 ? override.fr : base.fr,
  };
}

function pickString(base: string, override?: string | null): string {
  return typeof override === "string" && override.length > 0 ? override : base;
}

function pickStringArray(base: string[], override?: string[] | null): string[] {
  if (!Array.isArray(override)) return base;
  const cleaned = override.map((s) => String(s).trim()).filter(Boolean);
  return cleaned.length > 0 ? cleaned : base;
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? U[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

export function mergeSiteCopy(raw?: DeepPartial<SiteCopyData> | null): SiteCopyData {
  if (!raw || typeof raw !== "object") return DEFAULT_SITE_COPY;

  const d = DEFAULT_SITE_COPY;
  const r = raw;
  const floats = r.hero?.floatLabels;

  return {
    brand: {
      name: pickString(d.brand.name, r.brand?.name),
      domain: pickString(d.brand.domain, r.brand?.domain),
      copyright: pickString(d.brand.copyright, r.brand?.copyright),
      eyebrow: mergeBilingual(d.brand.eyebrow, r.brand?.eyebrow),
      estLabel: pickString(d.brand.estLabel, r.brand?.estLabel),
      tagline: mergeBilingual(d.brand.tagline, r.brand?.tagline),
      everywhere: mergeBilingual(d.brand.everywhere, r.brand?.everywhere),
    },
    hero: {
      statement: mergeBilingual(d.hero.statement, r.hero?.statement),
      whisperHint: mergeBilingual(d.hero.whisperHint, r.hero?.whisperHint),
      floatLabels: [
        pickString(d.hero.floatLabels[0], Array.isArray(floats) ? floats[0] : undefined),
        pickString(d.hero.floatLabels[1], Array.isArray(floats) ? floats[1] : undefined),
        pickString(d.hero.floatLabels[2], Array.isArray(floats) ? floats[2] : undefined),
      ],
    },
    manifesto: {
      en: pickStringArray(d.manifesto.en, r.manifesto?.en),
      fr: pickStringArray(d.manifesto.fr, r.manifesto?.fr),
      sandWords: Array.isArray(r.manifesto?.sandWords)
        ? r.manifesto.sandWords.map((s) => String(s).trim()).filter(Boolean)
        : d.manifesto.sandWords,
    },
    sections: {
      projects: {
        kicker: mergeBilingual(d.sections.projects.kicker, r.sections?.projects?.kicker),
        title: mergeBilingual(d.sections.projects.title, r.sections?.projects?.title),
        sub: mergeBilingual(d.sections.projects.sub, r.sections?.projects?.sub),
        all: mergeBilingual(d.sections.projects.all, r.sections?.projects?.all),
        back: mergeBilingual(d.sections.projects.back, r.sections?.projects?.back),
        idea: mergeBilingual(d.sections.projects.idea, r.sections?.projects?.idea),
        craft: mergeBilingual(d.sections.projects.craft, r.sections?.projects?.craft),
      },
      demos: {
        kicker: mergeBilingual(d.sections.demos.kicker, r.sections?.demos?.kicker),
        title: mergeBilingual(d.sections.demos.title, r.sections?.demos?.title),
        sub: mergeBilingual(d.sections.demos.sub, r.sections?.demos?.sub),
        all: mergeBilingual(d.sections.demos.all, r.sections?.demos?.all),
        embedded: mergeBilingual(d.sections.demos.embedded, r.sections?.demos?.embedded),
        external: mergeBilingual(d.sections.demos.external, r.sections?.demos?.external),
      },
      notes: {
        kicker: mergeBilingual(d.sections.notes.kicker, r.sections?.notes?.kicker),
        title: mergeBilingual(d.sections.notes.title, r.sections?.notes?.title),
        sub: mergeBilingual(d.sections.notes.sub, r.sections?.notes?.sub),
        all: mergeBilingual(d.sections.notes.all, r.sections?.notes?.all),
        back: mergeBilingual(d.sections.notes.back, r.sections?.notes?.back),
      },
      now: {
        kicker: mergeBilingual(d.sections.now.kicker, r.sections?.now?.kicker),
        title: mergeBilingual(d.sections.now.title, r.sections?.now?.title),
        lead: mergeBilingual(d.sections.now.lead, r.sections?.now?.lead),
        updated: mergeBilingual(d.sections.now.updated, r.sections?.now?.updated),
        logTitle: mergeBilingual(d.sections.now.logTitle, r.sections?.now?.logTitle),
        moreLink: mergeBilingual(d.sections.now.moreLink, r.sections?.now?.moreLink),
      },
      services: {
        kicker: mergeBilingual(d.sections.services.kicker, r.sections?.services?.kicker),
        title: mergeBilingual(d.sections.services.title, r.sections?.services?.title),
        sub: mergeBilingual(d.sections.services.sub, r.sections?.services?.sub),
        cta: mergeBilingual(d.sections.services.cta, r.sections?.services?.cta),
      },
      about: {
        kicker: mergeBilingual(d.sections.about.kicker, r.sections?.about?.kicker),
        title: mergeBilingual(d.sections.about.title, r.sections?.about?.title),
        body: mergeBilingual(d.sections.about.body, r.sections?.about?.body),
        extraParagraphs: {
          en: Array.isArray(r.sections?.about?.extraParagraphs?.en)
            ? r.sections.about.extraParagraphs.en.map((s) => String(s).trim()).filter(Boolean)
            : d.sections.about.extraParagraphs.en,
          fr: Array.isArray(r.sections?.about?.extraParagraphs?.fr)
            ? r.sections.about.extraParagraphs.fr.map((s) => String(s).trim()).filter(Boolean)
            : d.sections.about.extraParagraphs.fr,
        },
        moreLink: mergeBilingual(d.sections.about.moreLink, r.sections?.about?.moreLink),
      },
      contact: {
        kicker: mergeBilingual(d.sections.contact.kicker, r.sections?.contact?.kicker),
        title: mergeBilingual(d.sections.contact.title, r.sections?.contact?.title),
        sub: mergeBilingual(d.sections.contact.sub, r.sections?.contact?.sub),
        email: pickString(d.sections.contact.email, r.sections?.contact?.email),
        copied: mergeBilingual(d.sections.contact.copied, r.sections?.contact?.copied),
        copyHint: mergeBilingual(d.sections.contact.copyHint, r.sections?.contact?.copyHint),
      },
    },
  };
}
