# Disha Parekh · Portfolio

My personal portfolio, built with React + Vite. No UI libraries; every style is hand-written CSS.

## Run it locally

```bash
npm install
npm run dev      # dev server with live reload
npm run build    # production build into dist/
```

## Where things live

| Path | What |
|---|---|
| `src/data/profile.js` | **All site text.** Edit this to update the portfolio. |
| `src/index.css` | Design tokens (colors, fonts, shadows) and shared styles |
| `src/components/` | One `.jsx` + `.css` pair per section |
| `.github/workflows/deploy.yml` | Auto-deploys to GitHub Pages on push to `main` |

## Note on dependencies

`package.json` pins `rollup` and `esbuild` to older versions via `overrides`.
Windows Smart App Control blocks recently released native binaries, so don't
remove the pins when updating packages.
