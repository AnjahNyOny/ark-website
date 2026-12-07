import type { AppMarkId } from "@/lib/i18n";
import { AppMark } from "./AppMarks";

/**
 * Plaque visuelle d'un projet : grille de construction très discrète en fond +
 * logo de l'application (preset Ark ou SVG personnalisé) centré au premier plan.
 */
export function ProjectVisual({ kind, customSvg }: { kind: AppMarkId; customSvg?: string | null }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "grid", placeItems: "center" }}>
      {/* Repères d'architecture discrets en arrière-plan */}
      <svg
        viewBox="0 0 320 220"
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <line x1="160" y1="16" x2="160" y2="204" stroke="rgba(244,242,238,0.06)" strokeDasharray="2 6" />
        <line x1="24" y1="110" x2="296" y2="110" stroke="rgba(244,242,238,0.06)" strokeDasharray="2 6" />
        <circle cx="160" cy="110" r="64" fill="none" stroke="rgba(214,199,174,0.09)" />
      </svg>

      {/* Logo Ark de l'app */}
      <div
        style={{
          width: 92,
          height: 92,
          color: "var(--fg)",
          position: "relative",
          zIndex: 1,
          display: "grid",
          placeItems: "center",
        }}
      >
        <AppMark id={kind} customSvg={customSvg} />
      </div>
    </div>
  );
}
