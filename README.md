<p align="center">
  <img src="src/assets/banner.png" alt="The Traveler's Watch: an agent-driven skill for project management assessment, led by the human-in-the-loop principle and context-driven analysis" width="100%">
</p>

# The Traveler's Watch: project site

A one-page portfolio for **[The Traveler's Watch (TTW)](https://github.com/Icharu/travelerswatch)**, a Claude Code
plugin and three Agent Skills for evaluation, methodology assessment, and context-drift watch in project work with
Claude. Built with React and Vite, ready for Vercel.

The page covers what TTW is and is not, the tale behind it, why it keeps a human in the loop, its positioning, how
it works, what it costs, install, data handling, the **referenced works**, **citation, DOI and Zenodo**, the
release history, the **license** and prohibited uses, **governance**, **contributing**, ISO/IEC 42001, and a media kit
with the project's own artwork.

## Three languages, picked by location

English (canonical), Português (Brasil) and 简体中文. On a visitor's first load, the language is chosen in this order:

| Signal | Example | Result |
|---|---|---|
| `?lang=` in the link | `/?lang=zh` | That language |
| The visitor's earlier choice (switcher, saved in `localStorage`) | picked EN last time | That language |
| **Location** from Vercel's edge (`x-vercel-ip-country`, via `/api/geo`) | visitor in Brazil, Portugal, Angola… | Português |
| | visitor in mainland China, Taiwan, Hong Kong, Macau | 简体中文 |
| Browser language (`navigator.languages`) | `pt-BR` browser in the US | Português |
| Otherwise | | English |

The rules live in [`src/i18n/resolve.ts`](src/i18n/resolve.ts) and are covered by tests. `/api/geo` only echoes the
two-letter country code Vercel already attaches to the request; it stores nothing and is never cached. The footer
tells each visitor why they got the language they see and lets them change it.

## Develop

```bash
npm install
npm run dev                      # http://localhost:5173
GEO_COUNTRY=BR npm run dev       # pretend to be a visitor in Brazil → Portuguese
GEO_COUNTRY=CN npm run dev       # → 简体中文
npm test                         # language rules, /api/geo, markup parser, translation parity
npm run build                    # typecheck + production build into dist/
```

## Deploy on Vercel

Import this repository in Vercel. No settings are needed: `vercel.json` sets the Vite build, security headers and
asset caching, and `api/geo.js` becomes a Vercel Function. On Vercel builds, `VERCEL_PROJECT_PRODUCTION_URL` makes the
social-card image URL absolute; set `SITE_URL` to override it (e.g. for a custom domain).

## Editing content

- Text: `src/i18n/content/en.ts` (canonical), `pt.ts`, `zh.ts`. Strings support `**bold**`, `*italic*`, `` `code` ``
  and `[links](https://…)`. `npm test` fails if a translation is missing a key, a list item, or a `{placeholder}`.
- Facts that do not change with the language (DOIs, releases, BibTeX, references): `src/data/`.
- Wording follows the source project's translation rules: every claim stays a *design intent*, a *mechanism*, or a
  *measured result*, as in [its CONTRIBUTING guide](https://github.com/Icharu/travelerswatch/blob/main/CONTRIBUTING.md#translations).
  The pt-BR and zh-Hans text is machine-assisted, as is the source project's.

## Layout

```text
api/geo.js               Vercel Function: { country } from x-vercel-ip-country
src/i18n/                resolve.ts (language rules) · LanguageProvider · content/{en,pt,zh}.ts
src/data/                project.ts (DOIs, releases, citation) · references.ts (referenced works)
src/sections/            Intro · Method · Scholarship · Project · Footer
src/components/          Header, language switcher, seal, copy button, rich text
src/styles/              tokens (palette sampled from the banners) · base · layout · sections
src/assets/, public/     TTW's icon, banners and social preview, plus favicons derived from the icon
```

## License

- **Site code**: MIT, see [LICENSE](LICENSE).
- **Text about TTW, the seal, banners and social preview**: © 2026 Icaro de Jesus Silva, from
  [Icharu/travelerswatch](https://github.com/Icharu/travelerswatch), licensed under
  [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

Cite TTW with its Zenodo concept DOI: [10.5281/zenodo.24543183](https://doi.org/10.5281/zenodo.24543183).
