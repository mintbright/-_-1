# One-file build (no Node.js needed for viewers)

This project is prepared to output a **single `index.html`** using Vite + `vite-plugin-singlefile`.
You (as the builder) need Node.js once to build. People who open the result **do not need Node**.

## Steps (builder only)
```bash
# 1) Install dependencies
npm ci || npm install

# 2) Build single-file
npm run build:single

# 3) Find the output:
#    dist/index.html  ← this is a standalone file. Share this file only.
#    (You can also share the whole dist/ folder.)
```

## How to open (for recipients)
Just double-click `index.html` or host it on any static server. No Node.js required.

## Notes
- The Vite config forces all JS/CSS/assets to inline into HTML.
- If the app fetches remote APIs, those calls still require network access when viewed.