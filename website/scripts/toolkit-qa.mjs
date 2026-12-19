// Run from website/ with external Playwright against a local static export.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import skills from '../content/skills.json' with { type: 'json' };
import manifest from './toolkit-hashes.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3299';
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  const found = new Set();
  const page = await browser.newPage({ viewport: { width: 360, height: 800 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(5000);
  for (const { slug, version } of skills) {
    const response = await page.goto(base + '/skills/' + slug + '/');
    assert.equal(response.status(), 200);
    const box = page.locator('section[aria-labelledby="toolkit"]');
    assert((await box.innerText()).includes('v' + version + ' · Chưa nghiệm thu'));
    const locked = slug.startsWith('sk04-');
    assert.equal(await box.locator('a[download]').count(), locked ? 1 : 3);
    if (locked) {
      const main = page.locator('main');
      assert((await main.innerText()).includes('Đang hoàn thiện'));
      assert.equal(await main.locator('pre, .copy-control, a[download]:not([href$="-form.md"])').count(), 0);
    } else {
      assert.equal(await page.locator('main .copy-control').count(), 1);
    }
    for (const link of await box.locator('a[download]').all()) {
      await link.focus();
      const [download] = await Promise.all([page.waitForEvent('download'),page.keyboard.press('Enter')]);
      const name = download.suggestedFilename();
      assert(name.startsWith(slug.slice(0,4)));
      assert.equal(createHash('sha256').update(readFileSync(await download.path())).digest('hex'), manifest[name]);
      found.add(name);
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  assert.deepEqual([...found].sort(), Object.keys(manifest).sort());
  assert.equal(found.size, 13);
  for (const name of ['sk04.zip','sk04-prompt.txt']) {
    const response = await page.request.get(base+'/toolkit/'+name);
    assert.equal(response.status(),404,name);
  }
  console.log('Two 404s, 13 keyboard downloads matched SHA-256, 5 labels and mobile widths checked');
} finally {
  await browser.close();
}
