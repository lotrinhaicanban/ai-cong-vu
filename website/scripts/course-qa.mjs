import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import lessons from '../content/lessons.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3238';
const key = 'ai-cong-vu:completed-lessons';
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(6000);
  // Ignore Markdown list markers, anchor URLs, punctuation and line breaks.
  const words = s => s.replace(/\]\(#[^)]+\)/g, ']').replace(/^\d+\. /gm, '').replace(/[^\p{L}\d]/gu, '');
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const button = name => page.getByRole('button', { name, exact: true });
  const link = name => page.getByRole('link', { name, exact: true });
  const visit = path => page.goto(base + path);
  const progress = n => page.getByText(n + '/8 bài hoàn thành', { exact: true }).waitFor();
  await visit('/');
  await link('Bắt đầu học').click();
  for (const [index, lesson] of lessons.entries()) {
    const code = lesson.title.slice(0, 3);
    await page.waitForURL(base + '/learn/' + lesson.slug + '/');
    await progress(index);
    await page.locator('#muc-1').waitFor();
    const text = words(await page.locator('main').textContent());
    for (const line of [lesson.body, lesson.exercise].join('\n').split('\n')) {
      if (!line.startsWith('## ')) assert(text.includes(words(line)), code + ' missing content: ' + line.slice(0, 48));
    }
    for (const id of ['muc-2', 'muc-4', 'muc-3', 'review']) {
      await button('Bước tiếp').click();
      await page.locator('#' + id).waitFor();
    }
    await page.locator('#review input[type=checkbox]').first().check();
    await button('Xem toàn bài').click();
    assert.equal(await page.locator('#prompt pre').textContent(), lesson.prompt);
    assert.equal(await page.locator('#data pre').textContent(), lesson.data);
    assert.equal(await page.locator('#review input[type=checkbox]:checked').count(), 1);
    assert.equal(await link('Thư viện ứng dụng').last().getAttribute('href'), '/ung-dung/#' + code);
    assert.equal(await link('Phòng thực hành').getAttribute('href'), '/lab/?lesson=' + code);
    if (index) assert.equal(await link('← Bài trước').getAttribute('href'), '/learn/' + lessons[index-1].slug + '/');
    await button('Đánh dấu đã hoàn thành').click();
    await progress(index+1);
    if (!index) {
      await visit('/learn/');
      await link('Tiếp tục học').click();
    } else if (index < 7) await link('Bài tiếp theo').click();
    else await link('Xem tiến độ').click();
  }
  await page.waitForURL(base + '/learn/');
  await progress(8);
  await page.reload();
  await link('Ôn lại giáo trình').click();
  await page.waitForURL('**/#course-lessons-title');
  page.once('dialog', dialog => dialog.dismiss());
  await button('Đặt lại tiến độ').click();
  await progress(8);
  page.once('dialog', dialog => dialog.accept());
  await button('Đặt lại tiến độ').click();
  await page.reload();
  await progress(0);
  assert.equal(await page.evaluate(k => localStorage.getItem(k), key), '[]');
  for (const lesson of lessons) {
    await visit('/learn/' + lesson.slug + '/');
    await link('Thư viện ứng dụng').last().click();
    const code = lesson.title.slice(0, 3);
    await page.waitForURL('**/ung-dung/#' + code);
    await page.locator('#' + code + ' a[href="/lab/?lesson=' + code + '"]').click();
    await page.waitForSelector('#permission');
    assert.equal(await page.locator('#task').inputValue(), 'lesson=' + code);
  }
  for (const method of ['getItem','setItem']) {
    const blocked = await browser.newPage();
    blocked.setDefaultTimeout(5000);
    await blocked.addInitScript(name => {
      Storage.prototype[name] = () => { throw new Error('blocked'); };
    }, method);
    await blocked.goto(base + '/learn/' + lessons[1].slug + '/#review');
    await blocked.getByText('Đánh dấu đã hoàn thành').click();
    await blocked.getByText(/Trình duyệt không lưu được/).waitFor();
    await blocked.getByText('Bài tiếp theo').click();
    await blocked.waitForURL('**/learn/' + lessons[2].slug + '/');
    await blocked.getByText('1/8 bài hoàn thành').waitFor();
    await blocked.reload();
    await blocked.getByText('0/8 bài hoàn thành').waitFor();
    await blocked.close();
  }
  assert.deepEqual(errors, []);
  console.log('8 lessons, 40 steps, library to lab, progress, review, reset/cancel, blocked read/write OK');
} finally {
  await browser.close();
}
