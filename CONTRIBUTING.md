# Contributing to ai-atlas-web

Search existing issues first. For a bug, include the model or tool name, view, browser and whether you opened the offline file. For a larger change, describe the intended workflow before implementing it.

Link the official model page or repository and explain the category and intended use.

### Local checks

Run from the repository root with Node.js 22.12 or later.

```sh
node scripts/check-atlas.mjs
node scripts/build-locales.mjs --check
```

Check both the local HTML file and the hosted view. Confirm search and navigation still work offline.

Submit a focused pull request with the commands you ran, results and remaining limitations. Use only redistributable examples. Do not attach private research data or credentials.

### Bilingual catalog

Edit the canonical Chinese `index.html`. For new or changed Chinese display text, update the corresponding exact source key in `locales/en.json` (`data` for catalog entries; `ui` for interface text). Run `node scripts/build-locales.mjs` to regenerate the English page. Include both generated and source changes in the PR, and check both languages. English translations are embedded at build time, not requested from an external translation service.
