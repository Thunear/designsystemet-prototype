# Visual review

The `visual-review` branch is a test space. Its GitHub Actions workflow runs on pushes to that branch. It does not deploy the prototype or change `main`.

The job builds the page the same way as Netlify, serves the result locally and takes Chromium screenshots in fresh contexts. The PNGs and measurements are in the `prototype-screenshots` artifact for three days. Check the latest run at [GitHub Actions](https://github.com/Thunear/designsystemet-prototype/actions/workflows/visual-review.yml).

- Inspect the homepage and editor at 390, 820 and 1440 pixels.
- At desktop width, check each theme, dark mode and the typography panel with the municipal preview.
- `CHECK_LIVE=true` also captures the public Netlify page at 390, 1440 and 1920 pixels. The first two sizes report byte-for-byte PNG equality. Differences are expected during design iteration. Review the images to decide whether a change is intentional.
- `SCREENSHOT_PREVIEWS=true` includes folded JPEG previews in the job log so a reviewer with log access can inspect the page without unpacking the ZIP. Each line starts with REVIEW followed by the screenshot name, vertical position, character offset and a chunk of base64. Join chunks by position and offset. Logs are public and follow GitHub's own retention settings. Only capture the public demo and keep credentials, real accounts and private data out of this workflow.

To run locally, install the Playwright version in the workflow and its Chromium browser. Run `node build.mjs`, serve `dist/` at `http://127.0.0.1:4173/`, then run `node review/capture.mjs`. Both optional flags are off by default outside CI.
