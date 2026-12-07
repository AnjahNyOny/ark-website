# Ark — 4rk.app

> Built in silence.

Site personnel d'Ark (Anjah Rakotovao), hébergé sur Cloudflare Pages.

## Structure

```
Ark/
├── site/                 ← Nouveau site (v2), en développement
├── archive/
│   └── site-v1/          ← Site actuellement en ligne (référence, ne plus modifier)
├── brand/
│   ├── persona.md        ← Positionnement, ton, couleurs, typos
│   ├── logo/             ← Logo "Missing keystone" : SVG, PNG-4096, Web-icons
│   └── explorations/     ← Recherches d'identité (HTML autonomes)
└── design/
    └── mockups/          ← Maquettes du site (HTML autonomes)
```

## Repères de marque

| Rôle | Couleur |
| --- | --- |
| Noir encre | `#0E0E0E` |
| Blanc cassé | `#F4F2EE` |
| Beige sable | `#D6C7AE` |
| Rouge Ark (accent rare) | `#C1121F` |

Typos : Space Grotesk (titres), Inter (texte), JetBrains Mono (code).

## Déploiement

Cloudflare Pages. Le dossier publié devra pointer vers le build de `site/`
(à reconfigurer dans le dashboard Pages une fois la v2 prête).
# ark-website
