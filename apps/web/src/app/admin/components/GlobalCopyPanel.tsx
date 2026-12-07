"use client";

import { useState, useTransition } from "react";
import type { SiteCopyData } from "@ark/db";
import { parseHeroStatement } from "@/components/CosmosHero";
import { saveSiteSettingsAction } from "../actions";
import styles from "../admin.module.css";

interface Props {
  settings: SiteCopyData;
  onSettingsChange: (next: SiteCopyData) => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

type CopyTab = "hero" | "manifesto" | "about" | "contact" | "sections";

export function GlobalCopyPanel({ settings, onSettingsChange, onNotify }: Props) {
  const [subtab, setSubtab] = useState<CopyTab>("hero");
  const [draft, setDraft] = useState<SiteCopyData>(settings);
  const [manifestoEn, setManifestoEn] = useState(settings.manifesto.en.join("\n"));
  const [manifestoFr, setManifestoFr] = useState(settings.manifesto.fr.join("\n"));
  const [sandWords, setSandWords] = useState(settings.manifesto.sandWords.join(", "));
  const [aboutExtraEn, setAboutExtraEn] = useState(settings.sections.about.extraParagraphs.en.join("\n\n"));
  const [aboutExtraFr, setAboutExtraFr] = useState(settings.sections.about.extraParagraphs.fr.join("\n\n"));
  const [pending, startTransition] = useTransition();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const payload: SiteCopyData = {
        ...draft,
        manifesto: {
          en: manifestoEn
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean),
          fr: manifestoFr
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean),
          sandWords: sandWords
            .split(",")
            .map((w) => w.trim())
            .filter(Boolean),
        },
        sections: {
          ...draft.sections,
          about: {
            ...draft.sections.about,
            extraParagraphs: {
              en: aboutExtraEn
                .split(/\r?\n\s*\r?\n/)
                .map((p) => p.trim())
                .filter(Boolean),
              fr: aboutExtraFr
                .split(/\r?\n\s*\r?\n/)
                .map((p) => p.trim())
                .filter(Boolean),
            },
          },
        },
      };

      const res = await saveSiteSettingsAction(payload);
      if (!res.ok || !res.data) {
        onNotify(res.ok ? "Erreur inconnue" : res.error, true);
        return;
      }
      setDraft(res.data);
      onSettingsChange(res.data);
      onNotify(res.message ?? "Textes sauvegardés.");
    });
  };

  const heroPreviewEn = parseHeroStatement(draft.hero.statement.en);
  const heroPreviewFr = parseHeroStatement(draft.hero.statement.fr);

  return (
    <div>
      <div className={styles.panelHead}>
        <div>
          <span className={styles.kicker}>06 · Textes globaux</span>
          <h1 className={styles.panelTitle}>Hero, Manifeste, About &amp; Contact</h1>
          <p className={styles.panelSub}>
            Tous les textes éditoriaux bilingues du site, mis à jour instantanément dès la sauvegarde.
          </p>
        </div>
      </div>

      <div className={styles.subtabs}>
        {(
          [
            ["hero", "Hero & Marque"],
            ["manifesto", "Manifeste"],
            ["about", "About"],
            ["contact", "Contact"],
            ["sections", "En-têtes de sections"],
          ] as [CopyTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`${styles.subtab} ${subtab === id ? styles.subtabActive : ""}`}
            onClick={() => setSubtab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className={styles.card}>
        {subtab === "hero" && (
          <>
            <h2 className={styles.cardSectionTitle}>Hero interactif (CosmosHero)</h2>
            <p className={styles.hint}>
              Entourez jusqu&apos;à 3 mots de crochets <code>[mot]</code> pour activer le survol interactif et les
              cartes flottantes. Un point final <code>.</code> sera coloré en rouge Ark.
            </p>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Phrase principale</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <textarea
                  value={draft.hero.statement.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, statement: { ...draft.hero.statement, en: e.target.value } },
                    })
                  }
                  className={styles.textarea}
                  rows={3}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Phrase principale</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <textarea
                  value={draft.hero.statement.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, statement: { ...draft.hero.statement, fr: e.target.value } },
                    })
                  }
                  className={styles.textarea}
                  rows={3}
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <div className={styles.previewBox}>
                <span className={styles.label}>Aperçu EN</span>
                <p className={styles.previewStatement}>
                  {heroPreviewEn.segments.map((s, i) =>
                    s.whisper ? (
                      <span key={i} className={styles.previewKeyword}>
                        {s.text}
                      </span>
                    ) : (
                      <span key={i}>{s.text}</span>
                    ),
                  )}
                  {heroPreviewEn.hasTrailingPeriod && <span style={{ color: "var(--ark-red)" }}>.</span>}
                </p>
              </div>
              <div className={styles.previewBox}>
                <span className={styles.label}>Aperçu FR</span>
                <p className={styles.previewStatement}>
                  {heroPreviewFr.segments.map((s, i) =>
                    s.whisper ? (
                      <span key={i} className={styles.previewKeyword}>
                        {s.text}
                      </span>
                    ) : (
                      <span key={i}>{s.text}</span>
                    ),
                  )}
                  {heroPreviewFr.hasTrailingPeriod && <span style={{ color: "var(--ark-red)" }}>.</span>}
                </p>
              </div>
            </div>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Indication de survol</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <input
                  value={draft.hero.whisperHint.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, whisperHint: { ...draft.hero.whisperHint, en: e.target.value } },
                    })
                  }
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Indication de survol</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <input
                  value={draft.hero.whisperHint.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, whisperHint: { ...draft.hero.whisperHint, fr: e.target.value } },
                    })
                  }
                  className={styles.input}
                />
              </label>
            </div>

            <div className={styles.grid3}>
              {[0, 1, 2].map((idx) => (
                <label key={idx} className={styles.field}>
                  <span className={styles.label}>Carte flottante 0{idx + 1}</span>
                  <input
                    value={draft.hero.floatLabels[idx as 0 | 1 | 2]}
                    onChange={(e) => {
                      const next: [string, string, string] = [...draft.hero.floatLabels];
                      next[idx as 0 | 1 | 2] = e.target.value;
                      setDraft({ ...draft, hero: { ...draft.hero, floatLabels: next } });
                    }}
                    className={`${styles.input} ${styles.inputMono}`}
                  />
                </label>
              ))}
            </div>

            <h2 className={styles.cardSectionTitle}>Identité, Eyebrow &amp; Pied de page</h2>

            <div className={styles.grid3}>
              <label className={styles.field}>
                <span className={styles.label}>Nom de marque</span>
                <input
                  value={draft.brand.name}
                  onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, name: e.target.value } })}
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Domaine affiché</span>
                <input
                  value={draft.brand.domain}
                  onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, domain: e.target.value } })}
                  className={`${styles.input} ${styles.inputMono}`}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Mention EST.</span>
                <input
                  value={draft.brand.estLabel}
                  onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, estLabel: e.target.value } })}
                  className={`${styles.input} ${styles.inputMono}`}
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Eyebrow Hero</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <input
                  value={draft.brand.eyebrow.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      brand: { ...draft.brand, eyebrow: { ...draft.brand.eyebrow, en: e.target.value } },
                    })
                  }
                  className={`${styles.input} ${styles.inputMono}`}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Eyebrow Hero</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <input
                  value={draft.brand.eyebrow.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      brand: { ...draft.brand, eyebrow: { ...draft.brand.eyebrow, fr: e.target.value } },
                    })
                  }
                  className={`${styles.input} ${styles.inputMono}`}
                />
              </label>
            </div>

            <div className={styles.grid3}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Signature (Tagline)</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <input
                  value={draft.brand.tagline.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      brand: { ...draft.brand, tagline: { ...draft.brand.tagline, en: e.target.value } },
                    })
                  }
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Signature (Tagline)</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <input
                  value={draft.brand.tagline.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      brand: { ...draft.brand, tagline: { ...draft.brand.tagline, fr: e.target.value } },
                    })
                  }
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Copyright footer</span>
                <input
                  value={draft.brand.copyright}
                  onChange={(e) => setDraft({ ...draft, brand: { ...draft.brand, copyright: e.target.value } })}
                  className={styles.input}
                />
              </label>
            </div>
          </>
        )}

        {subtab === "manifesto" && (
          <>
            <h2 className={styles.cardSectionTitle}>Manifeste illuminé au scroll</h2>
            <p className={styles.hint}>
              Une phrase par ligne. Le dernier point de la dernière ligne prend automatiquement l&apos;accent rouge Ark.
            </p>
            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Lignes du manifeste</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <textarea
                  value={manifestoEn}
                  onChange={(e) => setManifestoEn(e.target.value)}
                  className={styles.textarea}
                  rows={5}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Lignes du manifeste</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <textarea
                  value={manifestoFr}
                  onChange={(e) => setManifestoFr(e.target.value)}
                  className={styles.textarea}
                  rows={5}
                />
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.label}>Mots accentués en beige sable #D6C7AE (séparés par des virgules)</span>
              <input
                value={sandWords}
                onChange={(e) => setSandWords(e.target.value)}
                className={`${styles.input} ${styles.inputMono}`}
                placeholder="work, holds, travail, tient"
              />
            </label>
          </>
        )}

        {subtab === "about" && (
          <>
            <h2 className={styles.cardSectionTitle}>Section &amp; Page About</h2>
            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Kicker</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <input
                  value={draft.sections.about.kicker.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        about: {
                          ...draft.sections.about,
                          kicker: { ...draft.sections.about.kicker, en: e.target.value },
                        },
                      },
                    })
                  }
                  className={`${styles.input} ${styles.inputMono}`}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Kicker</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <input
                  value={draft.sections.about.kicker.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        about: {
                          ...draft.sections.about,
                          kicker: { ...draft.sections.about.kicker, fr: e.target.value },
                        },
                      },
                    })
                  }
                  className={`${styles.input} ${styles.inputMono}`}
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Texte principal (Home + /about)</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <textarea
                  value={draft.sections.about.body.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        about: {
                          ...draft.sections.about,
                          body: { ...draft.sections.about.body, en: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.textarea}
                  rows={5}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Texte principal (Home + /about)</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <textarea
                  value={draft.sections.about.body.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        about: {
                          ...draft.sections.about,
                          body: { ...draft.sections.about.body, fr: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.textarea}
                  rows={5}
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Paragraphes additionnels sur /about (optionnel)</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <textarea
                  value={aboutExtraEn}
                  onChange={(e) => setAboutExtraEn(e.target.value)}
                  className={styles.textarea}
                  rows={5}
                  placeholder="Séparez les paragraphes par une ligne vide."
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Paragraphes additionnels sur /about (optionnel)</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <textarea
                  value={aboutExtraFr}
                  onChange={(e) => setAboutExtraFr(e.target.value)}
                  className={styles.textarea}
                  rows={5}
                  placeholder="Séparez les paragraphes par une ligne vide."
                />
              </label>
            </div>
          </>
        )}

        {subtab === "contact" && (
          <>
            <h2 className={styles.cardSectionTitle}>Section &amp; Page Contact</h2>
            <label className={styles.field}>
              <span className={styles.label}>Adresse e-mail copiable (TelegraphMail)</span>
              <input
                type="email"
                value={draft.sections.contact.email}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    sections: {
                      ...draft.sections,
                      contact: { ...draft.sections.contact, email: e.target.value },
                    },
                  })
                }
                className={`${styles.input} ${styles.inputMono}`}
              />
            </label>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Titre</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <input
                  value={draft.sections.contact.title.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        contact: {
                          ...draft.sections.contact,
                          title: { ...draft.sections.contact.title, en: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Titre</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <input
                  value={draft.sections.contact.title.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        contact: {
                          ...draft.sections.contact,
                          title: { ...draft.sections.contact.title, fr: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.input}
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Sous-titre</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <textarea
                  value={draft.sections.contact.sub.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        contact: {
                          ...draft.sections.contact,
                          sub: { ...draft.sections.contact.sub, en: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.textarea}
                  rows={3}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Sous-titre</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <textarea
                  value={draft.sections.contact.sub.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        contact: {
                          ...draft.sections.contact,
                          sub: { ...draft.sections.contact.sub, fr: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.textarea}
                  rows={3}
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Indication copie</span>
                  <span className={styles.langTag}>EN</span>
                </span>
                <input
                  value={draft.sections.contact.copyHint.en}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        contact: {
                          ...draft.sections.contact,
                          copyHint: { ...draft.sections.contact.copyHint, en: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <span>Indication copie</span>
                  <span className={styles.langTag}>FR</span>
                </span>
                <input
                  value={draft.sections.contact.copyHint.fr}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      sections: {
                        ...draft.sections,
                        contact: {
                          ...draft.sections.contact,
                          copyHint: { ...draft.sections.contact.copyHint, fr: e.target.value },
                        },
                      },
                    })
                  }
                  className={styles.input}
                />
              </label>
            </div>
          </>
        )}

        {subtab === "sections" && (
          <>
            <h2 className={styles.cardSectionTitle}>En-têtes des sections Projets, Démos &amp; Notes</h2>

            {(["projects", "demos", "notes"] as const).map((key) => {
              const section = draft.sections[key];
              return (
                <div key={key} style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 16, borderBottom: "1px solid var(--ark-hair)" }}>
                  <span className={styles.kicker}>{key}</span>
                  <div className={styles.grid2}>
                    <label className={styles.field}>
                      <span className={styles.label}>
                        <span>Kicker</span>
                        <span className={styles.langTag}>EN</span>
                      </span>
                      <input
                        value={section.kicker.en}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: {
                              ...draft.sections,
                              [key]: { ...section, kicker: { ...section.kicker, en: e.target.value } },
                            },
                          })
                        }
                        className={`${styles.input} ${styles.inputMono}`}
                      />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.label}>
                        <span>Kicker</span>
                        <span className={styles.langTag}>FR</span>
                      </span>
                      <input
                        value={section.kicker.fr}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: {
                              ...draft.sections,
                              [key]: { ...section, kicker: { ...section.kicker, fr: e.target.value } },
                            },
                          })
                        }
                        className={`${styles.input} ${styles.inputMono}`}
                      />
                    </label>
                  </div>
                  <div className={styles.grid2}>
                    <label className={styles.field}>
                      <span className={styles.label}>
                        <span>Titre</span>
                        <span className={styles.langTag}>EN</span>
                      </span>
                      <input
                        value={section.title.en}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: {
                              ...draft.sections,
                              [key]: { ...section, title: { ...section.title, en: e.target.value } },
                            },
                          })
                        }
                        className={styles.input}
                      />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.label}>
                        <span>Titre</span>
                        <span className={styles.langTag}>FR</span>
                      </span>
                      <input
                        value={section.title.fr}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: {
                              ...draft.sections,
                              [key]: { ...section, title: { ...section.title, fr: e.target.value } },
                            },
                          })
                        }
                        className={styles.input}
                      />
                    </label>
                  </div>
                  <div className={styles.grid2}>
                    <label className={styles.field}>
                      <span className={styles.label}>
                        <span>Sous-titre</span>
                        <span className={styles.langTag}>EN</span>
                      </span>
                      <input
                        value={section.sub.en}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: {
                              ...draft.sections,
                              [key]: { ...section, sub: { ...section.sub, en: e.target.value } },
                            },
                          })
                        }
                        className={styles.input}
                      />
                    </label>
                    <label className={styles.field}>
                      <span className={styles.label}>
                        <span>Sous-titre</span>
                        <span className={styles.langTag}>FR</span>
                      </span>
                      <input
                        value={section.sub.fr}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            sections: {
                              ...draft.sections,
                              [key]: { ...section, sub: { ...section.sub, fr: e.target.value } },
                            },
                          })
                        }
                        className={styles.input}
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </>
        )}

        <div className={styles.actionsBar}>
          <span className={styles.hint}>Sauvegarde tous les onglets de textes globaux en une opération.</span>
          <button type="submit" disabled={pending} className={styles.btnPrimary}>
            {pending ? "Enregistrement…" : "Sauvegarder les textes"}
          </button>
        </div>
      </form>
    </div>
  );
}
