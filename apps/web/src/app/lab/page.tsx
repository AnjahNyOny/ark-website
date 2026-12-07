import Link from "next/link";
import { Wordmark } from "@ark/ui";
import styles from "./page.module.css";

const DIRECTIONS = [
  {
    id: "A",
    href: "/lab/a",
    name: "Instrument",
    ref: "Teenage Engineering × Ark",
    summary:
      "Header 100 % icônes où chaque icône a sa propre animation au hover et au clic (et uniquement au clic sur mobile), ventilateur à inertie réelle, arche interactive à 3 contrôles matériels, rack modulaire et séquenceur 8 pas intégré.",
    elements: [
      "Header 100 % icônes cinétiques (fan à inertie, pied à coulisse, iris, radar, split-flap EN/FR)",
      "Hero Canvas interactif avec 3 sliders matériels (Tension, Arches, Ouverture)",
      "Rack modulaire Projets + séquenceur 8 pas jouable dans la section Démos",
      "Fiche technique Notes / Now / Services + email cliquable",
    ],
  },
  {
    id: "B",
    href: "/lab/b",
    name: "Craft",
    ref: "Rauno.me × Ark",
    summary:
      "Micro-interactions tactiles : dock magnétique flottant en bas, vraie palette de commandes ⌘K, 3 micro-expériences manipulables dans le Hero, bento projets à halo curseur et tiroir d'inspection rapide.",
    elements: [
      "Dock magnétique flottant (grossissement gaussien) + palette ⌘K fonctionnelle",
      "3 expériences interactives dans le Hero (champ d'aiguilles, scrubber d'arche, oscillateur)",
      "Bento Projets avec éclairage de bordure au curseur + drawer d'inspection",
      "Lignes Notes avec surbrillance douce au survol",
    ],
  },
  {
    id: "C",
    href: "/lab/c",
    name: "Silence",
    ref: "Cosmos.so × Ark",
    summary:
      "Direction typographique et éditoriale : mots-clés interactifs qui révèlent des fragments visuels au survol, manifeste qui s'illumine mot par mot au scroll, galerie en quinconce très aérée.",
    elements: [
      "Header éditorial ultra-léger avec respiration du tracking au survol",
      "Hero typographique avec mots-clés révélant des cartes flottantes",
      "Manifeste illuminé mot par mot au fil du scroll (un seul point rouge Ark)",
      "Galerie en quinconce calme + modale plein écran épurée",
    ],
  },
];

export default function LabIndexPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <Link href="/" className={styles.logo} aria-label="Retour">
            <Wordmark height={20} />
          </Link>
          <span className={styles.kicker}>DESIGN LAB · V2 EXPLORATIONS</span>
        </header>

        <section className={styles.intro}>
          <h1>Trois directions à explorer et mixer.</h1>
          <p>
            Chaque maquette reprend l&apos;ADN Ark (noir encre, blanc cassé, beige sable, rouge rare),
            gère le bilingue EN / FR en direct et couvre toutes les sections. Ouvre-les une par une,
            teste les interactions desktop et mobile, puis dis-moi quels éléments tu veux combiner.
          </p>
        </section>

        <section className={styles.grid}>
          {DIRECTIONS.map((d) => (
            <Link key={d.id} href={d.href} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.badge}>DIRECTION {d.id}</span>
                <span className={styles.ref}>{d.ref}</span>
              </div>
              <h2>{d.name}</h2>
              <p className={styles.summary}>{d.summary}</p>
              <ul className={styles.list}>
                {d.elements.map((el) => (
                  <li key={el}>{el}</li>
                ))}
              </ul>
              <span className={styles.cta}>Ouvrir /lab/{d.id.toLowerCase()} →</span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
