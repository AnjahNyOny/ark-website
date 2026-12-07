import type { AppMarkId } from "@/lib/content";

interface MarkProps {
  id: AppMarkId;
  className?: string;
}

/**
 * Versions « Ark » des logos de chaque application :
 * Géométrie architecturale monochrome (#F4F2EE) + touche sable (#D6C7AE),
 * reprenant la silhouette d'origine de chaque app avec la retenue et les brèches ouvertes d'Ark.
 */
export function AppMark({ id, className }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Alarobia — étiquette de prix (icon.svg) revisitée en version Ark avec A sans clé de voûte + r */}
      {id === "alarobia" && (
        <>
          {/* Contour étiquette avec brèche ouverte façon clé de voûte sur l'arête haute */}
          <path d="M29 14H17.5L7 32L17.5 50H53A4 4 0 0 0 57 46V18A4 4 0 0 0 53 14H35" />
          {/* Œillet sable */}
          <circle cx="16.5" cy="32" r="2.6" stroke="#D6C7AE" />
          {/* Monogramme "Ar" en géométrie Ark */}
          <path d="M25.5 40V31.5A5.5 5.5 0 0 1 30 26.1" stroke="#D6C7AE" />
          <path d="M36.5 40V31.5A5.5 5.5 0 0 0 32 26.1" stroke="#D6C7AE" />
          <path d="M43 40V27.5M43 32A4.5 4.5 0 0 1 48.5 28" />
        </>
      )}

      {/* Doobleo — micro de studio rétro (favicon.svg) en lignes Ark */}
      {id === "doobleo" && (
        <>
          {/* Capsule micro avec sommet ouvert (missing keystone) */}
          <path d="M22 33V20A10 10 0 0 1 30 10.2" />
          <path d="M42 33V20A10 10 0 0 0 34 10.2" />
          <path d="M22 33A10 10 0 0 0 42 33" />
          {/* Grille acoustique sable */}
          <line x1="26" y1="20" x2="38" y2="20" stroke="#D6C7AE" />
          <line x1="26" y1="26" x2="38" y2="26" stroke="#D6C7AE" />
          <line x1="26" y1="32" x2="38" y2="32" stroke="#D6C7AE" />
          {/* Berceau et pied */}
          <path d="M16 32A16 16 0 0 0 48 32" strokeOpacity="0.65" />
          <line x1="32" y1="48" x2="32" y2="55" />
          <path d="M22 55H42" stroke="#D6C7AE" />
        </>
      )}

      {/* Henoy — H musical (icone-app.svg : deux hampes, ligature montante, deux têtes de notes inclinées) */}
      {id === "henoy" && (
        <>
          {/* Hampes verticales */}
          <line x1="23" y1="12" x2="23" y2="45" />
          <line x1="45" y1="12" x2="45" y2="42" />
          {/* Ligature montante avec brèche Ark au centre */}
          <line x1="23" y1="31.5" x2="32" y2="29.7" stroke="#D6C7AE" strokeWidth="2.6" />
          <line x1="36" y1="28.9" x2="45" y2="27.1" stroke="#D6C7AE" strokeWidth="2.6" />
          {/* Têtes de notes inclinées */}
          <ellipse cx="18.5" cy="47.5" rx="6.2" ry="4.4" transform="rotate(-22 18.5 47.5)" />
          <ellipse cx="40.5" cy="44.5" rx="6.2" ry="4.4" transform="rotate(-22 40.5 44.5)" stroke="#D6C7AE" />
        </>
      )}

      {/* Jereo — œil minimaliste (favicon.svg) avec sommet brisé Ark + iris sable */}
      {id === "jereo" && (
        <>
          {/* Paupière supérieure brisée à la clé de voûte */}
          <path d="M8 32C13 23.5 21 18.5 29.5 18" />
          <path d="M56 32C51 23.5 43 18.5 34.5 18" />
          {/* Paupière inférieure */}
          <path d="M8 32C13.5 40.5 22 46 32 46C42 46 50.5 40.5 56 32" />
          {/* Iris sable et pupille */}
          <circle cx="32" cy="32" r="8.5" stroke="#D6C7AE" />
          <circle cx="32" cy="32" r="2.6" fill="#D6C7AE" stroke="none" />
        </>
      )}

      {/* Sacred Timeline (Marvel) — anneau temporel brisé + axe et branches nexus sable */}
      {id === "sacred-timeline" && (
        <>
          <path d="M29.5 11.2A21 21 0 1 0 34.5 11.2" strokeOpacity="0.6" />
          <line x1="6" y1="32" x2="58" y2="32" />
          <path d="M24 32C30 32 34 24 44 21" stroke="#D6C7AE" />
          <path d="M28 32C34 32 38 40 48 43" stroke="#D6C7AE" />
          <circle cx="32" cy="32" r="2.6" fill="currentColor" stroke="none" />
        </>
      )}

      {/* Madapoly — plateau losange isométrique ouvert + dé / marqueur sable */}
      {id === "madapoly" && (
        <>
          <path d="M29 10L10 29L32 51L54 29L35 10" />
          <path d="M18 29L32 43L46 29L32 15Z" strokeOpacity="0.38" />
          <circle cx="32" cy="24" r="1.8" fill="#D6C7AE" stroke="none" />
          <circle cx="27" cy="31" r="1.8" fill="#D6C7AE" stroke="none" />
          <circle cx="37" cy="31" r="1.8" fill="#D6C7AE" stroke="none" />
        </>
      )}

      {/* Knighty — heaume de chevalier en arche Ark + visière T sable */}
      {id === "knighty" && (
        <>
          <path d="M16 49V27A16 16 0 0 1 29.5 11.2" />
          <path d="M48 49V27A16 16 0 0 0 34.5 11.2" />
          <path d="M16 49L26 53H38L48 49" strokeOpacity="0.6" />
          {/* Visière en T */}
          <path d="M22 30H42M32 30V45" stroke="#D6C7AE" />
        </>
      )}

      {/* Lalao — salle de mini-jeux 4 joueurs (croix ouverte + 4 nœuds joueurs sable) */}
      {id === "lalao" && (
        <>
          <path d="M32 10V24M32 40V54M10 32H24M40 32H54" />
          <circle cx="20" cy="20" r="3" stroke="#D6C7AE" />
          <circle cx="44" cy="20" r="3" stroke="#D6C7AE" />
          <circle cx="20" cy="44" r="3" stroke="#D6C7AE" />
          <circle cx="44" cy="44" r="3" stroke="#D6C7AE" />
        </>
      )}
    </svg>
  );
}
