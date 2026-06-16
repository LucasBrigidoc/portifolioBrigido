---
name: react-aria missing .mjs files
description: react-aria v3.49.0 ships without .mjs ESM build artifacts, causing build failures with @keystatic/core
---

## Rule
After `npm install`, run `node scripts/fix-react-aria.js` to create missing `.mjs` files.

**Why:** react-aria v3.49.0 includes `.mjs.map` source maps but not the actual `.mjs` ESM build files. The `@react-aria/*` packages (used by `@keystatic/core`) import from `react-aria/*.mjs` which don't exist, causing 134+ esbuild resolution errors. There was also one empty `.js.map` file (`fi-FI.js.map`) causing an "Unexpected end of file in source map" error.

**How to apply:** The `postinstall` script in `package.json` runs `node scripts/fix-react-aria.js` automatically after every `npm install`. The script copies all `.js` files to `.mjs` in react-aria's dist/exports, dist/private, and i18n directories, and also fixes empty source map files.
