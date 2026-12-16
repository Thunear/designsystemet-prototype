# Designsystemet – prototype

The home page and theme builder share a single theme model. The app runs in the browser with no secrets, services, analytics or account setup. It uses standard JavaScript, HTML, CSS nesting and container queries. The web fonts load from Google Fonts and have local fallbacks.

## Run

Use Node.js 22 or newer. Run `node build.mjs` to build `dist/index.html` and copy the article images to `dist/articles/`. Open the HTML file in a modern browser. There are no packages to install. Run `node test.mjs` to check the model, views and export paths.

## Structure

- `src/model.js` contains the theme presets, state, storage validation and palette calculations.
- `src/art.js` contains the illustrations and line icons. `src/marks.js` holds the official brand assets.
- `src/front.js` renders the public page, theme switcher and building blocks.
- `src/guides.js`, `src/benefits.js`, `src/stories.js` and `src/footer.js` render the individual sections of the page in Norwegian and English.
- `src/controls.js` renders the editor shell, control panels and history actions.
- `src/previews.js` renders the component, colour, typography and municipality examples.
- `src/dialogs.js` handles imports, downloads, block details and confirmations.
- `src/events.js` binds the UI, navigation and live updates.
- `styles/` separates the public page, responsive styles, editor and examples.

The build concatenates these source files into one private function scope in dependency order. To add a panel, add its metadata to `panels`, register the rendering function in `panelViews` and add its event handling. For a preview, add an entry to `views` and `previewViews`. Keep theme custom properties scoped to the preview or the public page so changes never affect the editor chrome.

## Netlify

The Netlify project is [designsystemet-prototype](https://app.netlify.com/projects/designsystemet-prototype). Use the repository root as the base directory. Pushes to `main` trigger an automatic production build.

The build uses Node.js 22, runs `node test.mjs && node build.mjs` and publishes only `dist/`. These settings are in `netlify.toml`. There are no API keys or dependencies to install.

The deployed site has two entry points, `/` for the front page and `/#temabygger` for the editor. A robots header asks search engines to skip the site. Anyone with the URL can still access it unless Netlify access controls are enabled.

To verify a deploy, match the Git commit in the Netlify deploy log and check both entry points. If a build fails, the last successful production version stays online.

## Home page content

The front page and the preview use the same markup. The first three steps link to the editor and to the theme and variable guides. Keep the copy in `t(norwegian, english)` calls. Use `@container site` to make the sections respond to the available preview width. The editor has its own `workbench` container.

The stories are a snapshot of the [blog](https://designsystemet.no/no/blog), curated in December 2026. Update the date, title, slug and corresponding `public/articles/<slug>.webp` together. The build checks the cover paths. See [source credits](THIRD_PARTY_NOTICES.md).

The [time savings model](https://designsystemet.no/no/intro/gains) uses 1,695 hours per full-time year. The example starts with four solutions at two full-time equivalents each. Building on top of Designsystemet assumes a 35% saving. Direct use assumes 25%. These figures are estimates. The calculator and audience selection stay in memory.

The footer's storage control replaces the production cookie consent endpoint. Turning off local persistence leaves only a preference flag in this site's storage.

## Scope

These are illustrative identities for design review. Fjellfjord is fictional. The semantic colour steps use a local approximation, not the production token generator. The JSON export includes base colours and corner radius. Typography and spacing are included in the prototype CSS. An import applies the first theme to the active example. User edits are per browser when storage is available. There is no multi-user sync.

- Theme workflow: https://designsystemet.no/no/fundamentals/start-here/own-theme
- Selective adoption: https://designsystemet.no/no/fundamentals/start-here/preparations
- Colour roles: https://designsystemet.no/no/fundamentals/theme/colors
