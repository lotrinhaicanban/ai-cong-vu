// Local WEB-017 lesson entry, screen sizes, keyboard and source visibility.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import lessons from '../content/lessons.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = new URL(process.argv[2]);
assert(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname));
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const sizes = [[320, 690], [390, 844], [768, 900], [1440, 900]];
let cases = 0;
try {
  for (const [width, height] of sizes) for (const colorScheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce' });
    const outside = [], errors = [];
    await ctx.route('**/*', route => {
      if (new URL(route.request().url()).origin === base.origin) return route.continue();
      outside.push(route.request().url());
      return route.abort();
    });
    const page = await ctx.newPage();
    page.on('pageerror', error => errors.push(error.message));
    for (const lesson of lessons) {
      const path = '/learn/' + lesson.slug + '/';
      const code = lesson.title.slice(0, 3);
      const heading = lesson.title.split(' — ')[1];
      await page.goto(new URL(path, base).href);
      await page.evaluate(() => document.fonts.ready);
      const overflows = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      assert.equal(await overflows(), false, code + ' initial overflow at ' + width);
      assert.equal(await page.locator('h1').textContent(), heading);
      assert.equal(await page.locator('.lesson-start img').evaluate(img => img.complete && img.naturalWidth > 0), true);
      assert.equal(await page.evaluate(() => document.fonts.check('700 26px ' +
        getComputedStyle(document.body).fontFamily, 'Số hóa tài liệu')), true);
      const practice = page.getByRole('link', { name: 'Bắt đầu thực hành' });
      const rect = await practice.boundingBox();
      assert(rect && rect.height >= 44 && rect.y + rect.height <= height, code + ' CTA below fold at ' + width);
      assert.equal(await page.getByRole('group', { name: 'Nền tảng AI' }).count(), 0);
      const currentStep = page.locator('.studio-steps [aria-current=step]');
      assert.match(await currentStep.innerText(), /Tình huống/);
      await practice.focus();
      await page.keyboard.press('Enter');
      await page.waitForURL('**/#muc-3');
      await page.waitForFunction(() => document.activeElement?.id === 'muc-3');
      assert.match(await currentStep.innerText(), /Tự làm/);
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => Boolean(document.activeElement?.closest('#muc-3'))), true);
      assert.equal(await page.getByRole('group', { name: 'Nền tảng AI' }).count(), 1);
      assert.match(await page.locator('#muc-3').innerText(), /Chỉ dùng dữ liệu giả lập đã được phép/);
      await page.getByText('Xem prompt nguyên văn', { exact: true }).click();
      assert.equal(await page.locator('#prompt pre').innerText(), lesson.prompt);
      await page.getByText('Xem dữ liệu giả lập', { exact: true }).click();
      assert.equal(await page.locator('#data pre').innerText(), lesson.data);
      assert.equal(await overflows(), false, code + ' practice overflow at ' + width);
      await page.getByRole('button', { name: 'Xem toàn bài', exact: true }).click();
      assert.equal(await page.locator('#review').isVisible(), true);
      assert.equal(await overflows(), false, code + ' full lesson overflow at ' + width);
      assert.equal(await page.getByRole('link', { name: 'Phòng thực hành', exact: true }).getAttribute('href'), '/lab/?lesson=' + code);
      cases++;
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(outside, []);
    await ctx.close();
  }
  const link = new URL('/learn/' + lessons[0].slug + '/#muc-3', base).href;
  const zoom = await browser.newPage({ viewport: { width: 640, height: 844 }, reducedMotion: 'reduce' });
  await zoom.goto(link);
  await zoom.waitForFunction(() => document.activeElement?.id === 'muc-3');
  await zoom.evaluate(() => { document.body.style.zoom = '2'; });
  assert.equal(await zoom.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
  assert(await zoom.getByRole('link', { name: 'Bắt đầu thực hành' }).isVisible());
  await zoom.close();
  assert.equal(cases, 64);
  console.log('Learning UX:', cases, 'lesson renders; above-fold CTA, keyboard/anchors, sample-only note, exact source, full view; 200% reflow smoke');
} finally {
  await browser.close();
}
