// This script captures the public prototype from a clean browser context.
// Run node build.mjs first. Serve dist/ at 127.0.0.1:4173.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const out = 'screenshots';
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = [];
const errors = [];

async function capture(page, name, fullPage = false) {
  const layout = await page.evaluate(async () => {
    const images = Array.from(document.images).filter(image => image.getClientRects().length);
    await Promise.all(images.map(async image => {
      image.loading = 'eager';
      await image.decode();
    }));
    await document.fonts.ready;
    const root = document.documentElement;
    return {
      width: innerWidth,
      height: root.scrollHeight,
      overflow: root.scrollWidth - root.clientWidth,
      loadedFonts: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))],
      images: images.length
    };
  });
  const png = await page.screenshot({ path: out + '/' + name + '.png', fullPage, animations:'disabled' });
  report.push({ name, ...layout });
  if (process.env.SCREENSHOT_PREVIEWS === 'true') await preview(page, name);
  if (layout.overflow > 1) errors.push(name + ': horizontal overflow');
  return png;
}

// Some review clients can read job logs but cannot unpack the PNG artifact.
// Include folded JPEG previews of this public, anonymous demo only.
async function preview(page, name) {
  const { width, height } = page.viewportSize();
  const length = name.startsWith('home-') && /[0-9]$/.test(name)
    ? await page.evaluate(() => document.documentElement.scrollHeight)
    : height;
  const step = Math.max(1100, height);
  console.log('::group::Visual review · ' + name);
  for (let y = 0; y < length; y += step) {
    const shot = await page.screenshot({
      type:'jpeg', quality:78, animations:'disabled',
      clip:{ x:0, y, width, height:Math.min(step, length - y) },
      fullPage:true
    });
    const bytes = shot.toString('base64');
    for (let offset = 0; offset < bytes.length; offset += 4096) {
      console.log('REVIEW ' + name + ' ' + y + ' ' + offset + ' ' + bytes.slice(offset, offset + 4096));
    }
  }
  console.log('::endgroup::');
}

async function captureWidth(width, height) {
  const page = await browser.newPage({ viewport:{ width, height }, locale:'nb-NO' });
  page.setDefaultTimeout(15000);
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4173/');
  await page.locator('.home h1').waitFor();
  await capture(page, 'home-' + width, true);
  if (width === 1440) {
    for (const theme of ['fjellskog','laser','agency','digdir']) {
      await page.locator('[data-do=theme][data-id=' + theme + ']').click();
      await page.evaluate(() => scrollTo(0, 0));
      if (theme !== 'digdir') await capture(page, 'home-' + theme);
    }
    await page.locator('.masthead [data-do=mode]').click();
    await capture(page, 'home-dark', true);
    await page.locator('.masthead [data-do=mode]').click();
  }
  await page.locator('.hero [data-do=builder]').click();
  await page.locator('.editor').waitFor();
  await capture(page, 'builder-' + width);
  if (width === 1440) {
    await page.locator('[data-field=view]').selectOption('city');
    await page.locator('.rail [data-id=type]').click();
    await capture(page, 'builder-typography');
  }
  await page.close();
}

// Compare a clean visit to Netlify with the exact branch build. Differences are
// expected when reviewing unpublished work, so they do not block the review.
async function checkProduction(width, height) {
  const page = await browser.newPage({ viewport:{ width, height }, locale:'nb-NO' });
  page.setDefaultTimeout(15000);
  try {
    const response = await page.goto('https://designsystemet-prototype.netlify.app/');
    if (!response.ok()) throw Error('HTTP ' + response.status());
    await page.locator('.home h1').waitFor();
    const image = await capture(page, 'netlify-' + width, true);
    if (width === 1440 || width === 390) {
      const local = await readFile(out + '/home-' + width + '.png');
      console.log('Identical home PNG at ' + width + 'px: ' + image.equals(local));
    }
    if (width === 1440) {
      await page.locator('.hero [data-do=builder]').click();
      await page.locator('.editor').waitFor();
      await capture(page, 'netlify-builder');
    }
  } catch (error) {
    errors.push('Netlify ' + width + ': ' + error.message);
  } finally {
    await page.close();
  }
}

try {
  for (const size of [[1440,1000],[390,844],[820,1180]]) await captureWidth(...size);
  if (process.env.CHECK_LIVE === 'true') {
    for (const size of [[1440,1000],[390,844],[1920,1080]]) await checkProduction(...size);
  }
} finally {
  await browser.close();
  await writeFile(out + '/report.json', JSON.stringify({ report, errors }, null, 2));
  console.table(report);
}
if (errors.length) throw Error(errors.join('\n'));
