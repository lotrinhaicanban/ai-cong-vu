import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import lessons from '../content/lessons.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = new URL(process.argv[2]);
const previous = process.argv[3] ? new URL(process.argv[3]) : null;
assert([base, ...(previous ? [previous] : [])].every(u => ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname)));
const steps = ['muc-1', 'muc-2', 'muc-4', 'muc-3', 'review'];
const names = ['Tình huống', 'Hiểu nhanh', 'Xem mẫu', 'Tự làm', 'Kiểm chứng'];
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const words = s => s.trim().split(/\s+/u).filter(Boolean).length;
const visibleWords = async page => page.locator('.studio-reading .reading-card:visible').evaluateAll(nodes => nodes.map(n => n.innerText).join(' ')).then(words);
const tally = { before: 0, after: 0, B01: { before: 0, after: 0 } };
let count = 0;
try {
  for (const [width, height] of [[320, 690], [390, 844], [768, 900], [1440, 900]]) for (const colorScheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce' });
    const errors = [], outside = [];
    await ctx.route('**/*', route => {
      const dest = new URL(route.request().url());
      if ([base.origin, previous?.origin].includes(dest.origin)) return route.continue();
      outside.push(dest.href);
      return route.abort();
    });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    const compare = previous && width === 390 && colorScheme === 'light';
    const old = compare ? await ctx.newPage() : null;
    const noOverflow = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    for (const lesson of lessons) {
      const code = lesson.title.slice(0,3), path = '/learn/' + lesson.slug + '/';
      await page.goto(new URL(path, base).href);
      await page.evaluate(() => document.fonts.ready);
      const jump = page.getByRole('link', {name:'Bắt đầu thực hành', exact:true});
      const rect = await jump.boundingBox();
      assert(rect && rect.height >= 44 && rect.y + rect.height <= height, code + ' CTA not on first view at ' + width);
      const buttons = page.getByRole('list', {name:'Năm bước học'}).getByRole('button');
      assert.equal(await buttons.count(), 5);
      for (const btn of await buttons.all()) {
        const box = await btn.boundingBox();
        assert(box && box.width >= 44 && box.height >= 44);
      }
      if (old) await old.goto(new URL(path, previous).href);
      for (const [index, id] of steps.entries()) {
        if (index === 3) {
          await jump.focus();
          await page.keyboard.press('Enter');
          await page.waitForURL('**/#muc-3');
        } else if (index) await buttons.nth(index).click();
        const step = page.locator('#'+id);
        await step.waitFor();
        if (index) await page.waitForFunction(id => document.activeElement?.id === id, id);
        const selected = buttons.nth(index);
        assert.equal(await selected.getAttribute('aria-current'), 'step');
        assert.equal(await selected.getAttribute('aria-label'), names[index]);
        await noOverflow();
        if (index < 4) assert.equal(await step.locator('details.lesson-reference[open]').count(), 0);
        if (index === 2) {
          assert(await step.locator('.lesson-mini-example').isVisible());
          assert.match(await step.locator('.lesson-mini-example').innerText(), /.+/);
        }
        if (index === 3) {
          assert(await step.getByText(/Chỉ dùng dữ liệu giả lập đã được phép/).isVisible());
          assert(await step.getByRole('group',{name:'Nền tảng AI'}).isVisible());
          assert(await step.evaluate(el => el.querySelector('#data').compareDocumentPosition(el.querySelector('#muc-5')) & Node.DOCUMENT_POSITION_FOLLOWING));
          await page.keyboard.press('Tab');
          assert(await page.evaluate(() => Boolean(document.activeElement?.closest('#muc-3'))));
        }
        if (old) {
          if (index) await old.getByRole('list',{name:'Năm bước học'}).getByRole('button').nth(index).click();
          await old.locator('#'+id).waitFor();
          const before = await visibleWords(old), after = await visibleWords(page);
          tally.before += before; tally.after += after;
          if (code === 'B01') { tally.B01.before += before; tally.B01.after += after; }
        }
      }
      const lessonNav = page.getByRole('navigation',{name:'Điều hướng bài học'});
      assert.equal(await lessonNav.locator('.btn:not(.secondary)').count(), 0);
      await page.getByRole('button',{name:'Xem toàn bài',exact:true}).click();
      assert.equal(await page.locator('.studio-reading .lesson-reference:not([open])').count(),0);
      assert.equal(await page.locator('#prompt pre').innerText(),lesson.prompt);
      assert.equal(await page.locator('#data pre').textContent(),lesson.data);
      await noOverflow();
      assert.equal(await page.getByRole('link',{name:'Phòng thực hành',exact:true}).getAttribute('href'), '/lab/?lesson='+code);
      assert.equal(await page.getByRole('link',{name:'Thư viện ứng dụng',exact:true}).last().getAttribute('href'),'/ung-dung/#'+code);
      count++;
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(outside, []);
    await ctx.close();
  }
  assert.equal(count,64);
  if(previous){
    assert(tally.after < tally.before * .8 && tally.B01.after < tally.B01.before * .8, JSON.stringify(tally));
    console.log('Visible word counts in guided lesson cards, all 40 steps at 390px light:',JSON.stringify(tally));
  }
  const p = await browser.newPage({viewport:{width:640,height:844},reducedMotion:'reduce'});
  await p.goto(new URL('/learn/'+lessons[0].slug+'/#muc-3',base).href);
  await p.waitForFunction(()=>document.activeElement?.id==='muc-3');
  await p.evaluate(()=>{document.body.style.zoom='2';});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth > innerWidth), false);
  for(const route of ['/workspace/','/toolkit/sk04.zip','/toolkit/sk04-prompt.txt'])
    assert.equal((await p.request.get(new URL(route,base).href)).status(),404);
  console.log(count,'lesson views, 5 steps each, keyboard/jump, 200% reflow smoke, unchanged prompt/data, and 3 protected 404s');
} finally {
  await browser.close();
}
