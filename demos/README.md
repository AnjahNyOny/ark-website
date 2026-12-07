# demos/

Une démo = un dossier. Deux façons de servir une démo :

| Type | Où | Quand |
| --- | --- | --- |
| **embedded** | `apps/web/src/app/demos/<slug>/` | Démo légère en React (animation, widget, outil front). Vit dans le site. |
| **external** | `demos/<slug>/` | Tout le reste : autre framework, backend Python/Go/Rust, WebSockets, IA, 3D lourde, jeu… Déployée seule sur `<slug>.4rk.app`. |

## Convention pour une démo externe

```
demos/<slug>/
├── README.md        ← ce que c'est, la stack, comment lancer
├── Dockerfile       ← obligatoire si ce n'est pas du Node/statique : rend la démo déployable partout
└── ...              ← code libre, n'importe quelle techno
```

- Si la démo est en JS/TS, ajoute un `package.json` nommé `@ark/demo-<slug>` : elle rejoint automatiquement le workspace pnpm et peut utiliser `@ark/ui` (logo, tokens).
- Sinon (Python, Go…), pnpm l'ignore ; seul le `Dockerfile` compte.
- Une fois en ligne, l'enregistrer dans la table `demos` (kind = `external`, url = `https://<slug>.4rk.app`) pour qu'elle apparaisse sur `/demos`.
