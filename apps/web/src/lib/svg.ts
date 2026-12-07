const MAX_SVG_BYTES = 32_768;

const ALLOWED_TAGS = new Set([
  "svg",
  "g",
  "path",
  "circle",
  "ellipse",
  "rect",
  "line",
  "polyline",
  "polygon",
  "defs",
  "lineargradient",
  "radialgradient",
  "stop",
  "clippath",
  "mask",
  "title",
  "desc",
]);

const ALLOWED_ATTRS = new Set([
  "viewbox",
  "xmlns",
  "fill",
  "fill-opacity",
  "fill-rule",
  "clip-rule",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-miterlimit",
  "stroke-opacity",
  "opacity",
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "points",
  "transform",
  "id",
  "offset",
  "stop-color",
  "stop-opacity",
  "gradientunits",
  "gradienttransform",
  "clip-path",
  "mask",
  "preserveaspectratio",
  "vector-effect",
  "role",
  "aria-hidden",
  "aria-label",
]);

const FORBIDDEN_PATTERNS = [
  /<\s*script\b/i,
  /<\s*foreignobject\b/i,
  /<\s*iframe\b/i,
  /<\s*object\b/i,
  /<\s*embed\b/i,
  /<\s*style\b/i,
  /<\s*use\b/i,
  /<\s*image\b/i,
  /<\s*animate/i,
  /<\s*set\b/i,
  /\bon[a-z]+\s*=/i,
  /javascript\s*:/i,
  /vbscript\s*:/i,
  /data\s*:/i,
  /expression\s*\(/i,
];

function isSafeAttrValue(name: string, value: string): boolean {
  const lower = value.toLowerCase();
  if (lower.includes("javascript:") || lower.includes("vbscript:") || lower.includes("data:")) {
    return false;
  }
  if (lower.includes("url(")) {
    // Autorise uniquement url(#local-id)
    const matches = value.match(/url\(([^)]+)\)/gi) ?? [];
    for (const m of matches) {
      const inner = m
        .slice(4, -1)
        .trim()
        .replace(/^['"]|['"]$/g, "");
      if (!inner.startsWith("#")) return false;
    }
  }
  if (name === "xmlns" && value !== "http://www.w3.org/2000/svg") {
    return false;
  }
  return true;
}

/**
 * Assainit strictement un fragment SVG via une liste blanche de balises et d'attributs.
 * Renvoie le SVG normalisé (sans width/height fixes pour s'adapter au conteneur), ou null s'il est invalide/dangereux.
 */
export function sanitizeSvg(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let cleaned = raw
    .trim()
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();

  if (!cleaned || cleaned.length > MAX_SVG_BYTES) return null;

  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(cleaned)) return null;
  }

  if (!/^<svg\b/i.test(cleaned) || !/<\/svg\s*>$/i.test(cleaned)) {
    return null;
  }

  // Vérifie chaque balise ouvrante / fermante et filtre les attributs selon la liste blanche
  let hasInvalid = false;
  let hasRootViewBox = false;
  let rootSeen = false;

  cleaned = cleaned.replace(/<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)([^>]*?)(\/?)>/g, (_match, slash: string, rawTag: string, rawAttrs: string, selfClose: string) => {
    const tag = rawTag.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      hasInvalid = true;
      return "";
    }

    if (slash === "/") {
      return `</${rawTag}>`;
    }

    const safeAttrs: string[] = [];
    const attrRegex = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let m: RegExpExecArray | null;
    while ((m = attrRegex.exec(rawAttrs)) !== null) {
      const attrName = m[1] ?? "";
      const attrVal = m[2] ?? m[3] ?? "";
      const lowerAttr = attrName.toLowerCase();
      if (!ALLOWED_ATTRS.has(lowerAttr)) continue;
      if (!isSafeAttrValue(lowerAttr, attrVal)) {
        hasInvalid = true;
        return "";
      }
      if (tag === "svg" && lowerAttr === "viewbox") {
        hasRootViewBox = true;
      }
      const escapedVal = attrVal.replace(/"/g, "&quot;");
      safeAttrs.push(`${attrName}="${escapedVal}"`);
    }

    if (tag === "svg" && !rootSeen) {
      rootSeen = true;
      if (!hasRootViewBox) {
        safeAttrs.unshift('viewBox="0 0 64 64"');
      }
      if (!safeAttrs.some((a) => a.toLowerCase().startsWith("aria-hidden="))) {
        safeAttrs.push('aria-hidden="true"');
      }
    }

    const attrStr = safeAttrs.length > 0 ? ` ${safeAttrs.join(" ")}` : "";
    return `<${rawTag}${attrStr}${selfClose ? " /" : ""}>`;
  });

  if (hasInvalid || !rootSeen) return null;
  return cleaned;
}

/** Vérifie rapidement si une chaîne SVG fournie est vide ou valide après sanitization. */
export function validateOptionalSvg(raw: string | null | undefined): { ok: true; svg: string | null } | { ok: false; error: string } {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return { ok: true, svg: null };
  const sanitized = sanitizeSvg(trimmed);
  if (!sanitized) {
    return {
      ok: false,
      error: "SVG invalide ou balises non autorisées (utilisez un <svg>…</svg> vectoriel sans script ni style).",
    };
  }
  return { ok: true, svg: sanitized };
}
