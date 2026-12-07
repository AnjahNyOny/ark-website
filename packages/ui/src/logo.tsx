import type { SVGProps } from "react";

type LogoProps = Omit<SVGProps<SVGSVGElement>, "viewBox"> & { title?: string };

/** Wordmark "ARK" — Missing keystone. Toujours une seule couleur (currentColor). */
export function Wordmark({ title = "Ark", ...props }: LogoProps) {
  return (
    <svg viewBox="-2 60 352.4 136" fill="currentColor" role="img" aria-label={title} {...props}>
      <path d="M0 184V121.83A52 52 0 0 1 47.8 70V84.06A38 38 0 0 0 14 121.83V184Z" />
      <path d="M104 184V121.83A52 52 0 0 0 56.2 70V84.06A38 38 0 0 1 90 121.83V184Z" />
      <path d="M148 72H162V184H148Z" />
      <path d="M155 72H190A33 33 0 0 1 222.73 100.8H208.53A19 19 0 0 0 190 86H155Z" />
      <path d="M155 124H190A19 19 0 0 0 208.53 109.2H222.73A33 33 0 0 1 190 138H155Z" />
      <path d="M190 124A33 33 0 0 1 223 157V184H209V157A19 19 0 0 0 190 138Z" />
      <path d="M263 72H277V184H263Z" />
      <path d="M285.4 121V135A63 63 0 0 0 348.4 72H334.4A49 49 0 0 1 285.4 121Z" />
      <path d="M285.4 135V121A63 63 0 0 1 348.4 184H334.4A49 49 0 0 0 285.4 135Z" />
    </svg>
  );
}

/** Symbole — l'arche sans clé de voûte. */
export function ArkSymbol({ title = "Ark", ...props }: LogoProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" role="img" aria-label={title} {...props}>
      <path d="M40 218V121.6A88 88 0 0 1 119.6 34V62.19A60 60 0 0 0 68 121.6V218Z" />
      <path d="M216 218V121.6A88 88 0 0 0 136.4 34V62.19A60 60 0 0 1 188 121.6V218Z" />
    </svg>
  );
}
