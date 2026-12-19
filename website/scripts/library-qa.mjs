// Static-export regression. Supply Playwright externally via NODE_PATH as for lab-qa.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import lessons from '../content/lessons.json' with { type: 'json' };
import skills from '../content/skills.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3237';
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (new URL(request.url()).origin !== base) errors.push(request.url());
  });
  page.setDefaultTimeout(6000);
  await page.goto(base + '/');
  await page.getByRole('link', { name: 'Thư viện ứng dụng' }).click();
  await page.waitForURL(base + '/ung-dung/');
  const input = page.getByRole('searchbox');
  const select = page.getByLabel('Nhóm công việc');
  const cards = page.locator('main article');
  const titles = async query => {
    await input.fill(query);
    return cards.locator('h2').allTextContents();
  };
  assert.equal(await cards.count(), 30);
  for (const phrase of ['công văn', 'đề nghị', 'số hóa', 'thể thức', 'tóm tắt', 'dữ liệu']) {
    const expected = await titles(phrase);
    assert(expected.length > 0, phrase);
    const decomposed = phrase.normalize('NFD');
    assert.deepEqual(await titles(decomposed), expected);
    const plain = decomposed.replace(/\p{M}/gu, '').replace(/đ/g, 'd');
    assert.deepEqual(await titles('  ' + plain.toUpperCase().replaceAll(' ', '   ') + ' '), expected);
  }
  await input.fill('');
  for (const [name, total] of Object.entries({
    'Họp và điều phối': 6, 'Soạn thảo': 6, 'Báo cáo và số liệu': 6, 'Xử lý tài liệu': 6, 'Tra cứu và kiểm tra': 6
  })) {
    await select.selectOption(name);
    assert.equal(await cards.count(), total);
  }
  assert.equal((await titles('SK05')).length, 1);
  assert.equal(await cards.locator('a').count(), 1);
  assert.equal((await titles('SK02')).length, 0);
  await page.getByText(/Không tìm thấy ứng dụng/).waitFor();
  const reset = page.getByRole('button', { name: 'Xóa bộ lọc' });
  await reset.focus();
  await page.keyboard.press('Enter');
  assert(await input.evaluate(element => element === document.activeElement));
  assert.equal(await cards.count(), 30);
  assert.equal((await titles('SK02')).length, 2);
  await input.fill('');
  for (const summary of await cards.locator('summary').all()) {
    await summary.focus();
    await page.keyboard.press('Space');
  }
  assert.equal(await cards.locator('details[open]').count(), 30);
  for (const card of await cards.all()) {
    const headings = await card.locator('h3').allTextContents();
    assert.deepEqual(headings.slice(0, 5), ['Mục tiêu', 'Chuẩn bị', 'Các bước', 'Giới hạn', 'Kiểm chứng']);
  }
  const links = await cards.locator('a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
  const expected = [
    ...lessons.map(item => '/learn/' + item.slug + '/'),
    ...skills.map(item => '/skills/' + item.slug + '/'),
    ...lessons.map(item => '/lab/?lesson=' + item.slug.slice(0, 3).toUpperCase()),
    ...['01:03','02:02','02:05','03:07','04:04'].map(pair => {
      const [skill, lesson] = pair.split(':');
      return '/lab/?skill=SK' + skill + '&lesson=B' + lesson;
    })
  ];
  assert.deepEqual([...new Set(links)].sort(), expected.sort());
  for (const href of expected) {
    assert.equal((await page.goto(base + href)).status(), 200);
    if (href.startsWith('/lab/')) {
      await page.waitForSelector('#permission');
      assert.equal(await page.locator('#task').inputValue(), href.split('?')[1]);
      assert.equal(await page.locator('#permission').isChecked(), false);
      assert.equal(await page.locator('.copy-control').count(), 0);
    }
  }
  assert.deepEqual(errors, []);
  console.log('30 cards, 6 search phrases, 5 filters, empty state, keyboard, 26 destinations and 13 permission gates OK');
} finally {
  await browser.close();
}
