import type { VisualKind } from "@/lib/content";

export function ProjectVisual({ kind }: { kind: VisualKind }) {
  return (
    <svg viewBox="0 0 320 220" aria-hidden="true">
      {kind === "keystone" && (
        <>
          <path d="M90 205V115A70 70 0 0 1 154 45.4" />
          <path d="M230 205V115A70 70 0 0 0 166 45.4" />
          <path d="M116 205V118A44 44 0 0 1 154 74.5" stroke="#D6C7AE" />
          <path d="M204 205V118A44 44 0 0 0 166 74.5" stroke="#D6C7AE" />
          <line x1="160" y1="18" x2="160" y2="205" strokeDasharray="2 6" strokeOpacity="0.35" />
        </>
      )}
      {kind === "wave" && (
        <>
          <path d="M24 110Q72 44 120 110T216 110T296 110" stroke="#D6C7AE" />
          <path d="M24 110Q72 168 120 110T216 110T296 110" strokeOpacity="0.45" />
          <line x1="24" y1="110" x2="296" y2="110" strokeOpacity="0.18" />
        </>
      )}
      {kind === "lattice" && (
        <>
          {[48, 86, 124, 162, 200, 238, 272].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={42 + ((i * 23) % 64)}
              x2={x}
              y2={182}
              stroke={i === 3 ? "#D6C7AE" : undefined}
            />
          ))}
          <line x1="36" y1="182" x2="284" y2="182" strokeOpacity="0.25" />
        </>
      )}
      {kind === "orbit" && (
        <>
          <circle cx="160" cy="110" r="68" strokeOpacity="0.35" />
          <circle cx="160" cy="110" r="42" stroke="#D6C7AE" />
          <circle cx="160" cy="110" r="14" />
          <line x1="60" y1="110" x2="260" y2="110" strokeDasharray="2 6" strokeOpacity="0.35" />
        </>
      )}
      {kind === "studio" && (
        <>
          <rect x="64" y="42" width="192" height="106" rx="2" strokeOpacity="0.35" />
          <line x1="64" y1="168" x2="256" y2="168" strokeOpacity="0.25" />
          <line x1="94" y1="168" x2="188" y2="168" stroke="#D6C7AE" />
          <circle cx="188" cy="168" r="3.5" fill="#D6C7AE" stroke="none" />
          <path d="M108 95h18l10-22 14 44 12-30 10 8h40" stroke="#D6C7AE" />
        </>
      )}
      {kind === "acoustic" && (
        <>
          <circle cx="160" cy="110" r="64" strokeOpacity="0.28" />
          <circle cx="160" cy="110" r="44" stroke="#D6C7AE" strokeDasharray="4 5" />
          <circle cx="160" cy="110" r="22" />
          <circle cx="160" cy="110" r="4" fill="#D6C7AE" stroke="none" />
        </>
      )}
      {kind === "cinema" && (
        <>
          <rect x="44" y="48" width="164" height="106" rx="2" strokeOpacity="0.45" />
          <rect x="190" y="106" width="86" height="66" rx="2" fill="#0E0E0E" stroke="#D6C7AE" />
          <circle cx="233" cy="139" r="14" strokeOpacity="0.6" />
          <line x1="64" y1="134" x2="170" y2="134" strokeDasharray="2 5" strokeOpacity="0.35" />
        </>
      )}
    </svg>
  );
}
