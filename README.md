# Designsystemet – prototype

The home page and theme builder share a single theme model. The app runs in the browser with no secrets, services, analytics or account setup. It uses standard JavaScript, HTML, CSS nesting and container queries. The web fonts load from Google Fonts and have local fallbacks.

## Run

Use Node.js 22 or newer. Run `node build.mjs` to create a standalone `dist/index.html`. Open the file in a modern browser. There are no packages to install. Run `node test.mjs` to check the model, views and export paths.

## Structure

- `src/model.js` contains the theme presets, state, storage validation and palette calculations.
- `src/art.js` contains the SVG illustrations and icon definitions.
- `src/front.js` renders the public page, theme switcher and building blocks.
- `src/controls.js` renders the editor shell, control panels and history actions.
- `src/previews.js` renders the component, colour, typography and municipality examples.
- `src/dialogs.js` handles imports, downloads, block details and confirmations.
- `src/events.js` binds the UI, navigation and live updates.
- `styles/` separates the public page, responsive styles, editor and examples.

The build concatenates these source files into one private function scope in dependency order. To add a panel, add its metadata to `panels`, register the rendering function in `panelViews` and add its event handling. For a preview, add an entry to `views` and `previewViews`. Keep theme custom properties scoped to the preview or the public page so changes never affect the editor chrome.

## Netlify

The Netlify project is [designsystemet-prototype](https://app.netlify.com/projects/designsystemet-prototype). Use the repository root as the base directory. Once GitHub is linked, pushes to the production branch trigger a build.

The build uses Node.js 22, runs `node test.mjs && node build.mjs` and publishes only `dist/`. These settings are in `netlify.toml`. There are no API keys or dependencies to install.

The deployed site has two entry points, `/` for the front page and `/#temabygger` for the editor. A robots header asks search engines to skip the site. Anyone with the URL can still access it unless Netlify access controls are enabled.

To verify a deploy, match the Git commit in the Netlify deploy log and check both entry points. If a build fails, the last successful production version stays online.

## Scope

These are illustrative identities for design review. Fjellfjord is fictional. The semantic colour steps use a local approximation, not the production token generator. The JSON export includes base colours and corner radius. Typography and spacing are included in the prototype CSS. An import applies the first theme to the active example. User edits are per browser when storage is available. There is no multi-user sync.

- Theme workflow: https://designsystemet.no/no/fundamentals/start-here/own-theme
- Selective adoption: https://designsystemet.no/no/fundamentals/start-here/preparations
- Colour roles: https://designsystemet.no/no/fundamentals/theme/colors
