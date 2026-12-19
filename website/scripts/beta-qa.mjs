// Run in website/ against the local static export. Playwright supplied externally.
import { createRequire } from 'node:module';
import { readFileSync, statSync } from 'node:fs';
import assert from 'node:assert/strict';
import lessons from '../content/lessons.json' with { type: 'json' };
import skills from '../content/skills.json' with { type: 'json' };
import config from '../vercel.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3299';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const routes = ['/','/learn/','/skills/','/lab/','/ung-dung/','/resources/','/safety/','/gioi-thieu/',
  ...lessons.map(row => '/learn/'+row.slug+'/'), ...skills.map(row => '/skills/'+row.slug+'/')];
assert.equal(routes.length,21);
assert.equal(config.git.deploymentEnabled['codex/web-010-beta'],false);
assert.equal(config.headers[0].headers.find(h => h.key === 'X-Content-Type-Options').value,'nosniff');
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const links = new Set(), errors = new Set(), sizes = [];
const ids = new Map();
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  page.on('pageerror',e => errors.add(e.message));
  page.on('request',r => {
    const url = new URL(r.url());
    if (url.protocol.startsWith('http') && url.origin !== base) errors.add(r.url());
  });
  page.on('response',r => { if (r.status() >= 400 && !r.url().includes('missing-beta')) errors.add(r.url()); });
  for (const width of [320,360,390,430,768,1440]) {
    await page.setViewportSize({width,height:900});
    for (const colorScheme of ['light','dark']) {
      await page.emulateMedia({colorScheme});
      for (const path of routes) {
        const response = await page.goto(base+path);
        assert.equal(response.status(),200,path);
        const state = await page.evaluate(async () => {
          await document.fonts.ready;
          const family = getComputedStyle(document.body).fontFamily.split(',')[0];
          const font = await document.fonts.load('17px '+family,'Tiếng Việt · Công vụ, kiểm chứng, Đắk Lắk');
          return { width:document.documentElement.scrollWidth, font:font.length,
            version:document.querySelector('.beta')?.textContent,
            ids:Array.from(document.querySelectorAll('[id]'),e => e.id),
            links:Array.from(document.links,e => e.href),
            lang:document.documentElement.lang, dark:matchMedia('(prefers-color-scheme: dark)').matches,
            reduced:matchMedia('(prefers-reduced-motion: reduce)').matches };
        });
        assert(state.width <= width,path+' overflow '+state.width+' at '+width);
        assert.equal(state.lang,'vi');
        assert(state.reduced && state.font>0 && state.dark===(colorScheme==='dark'),path);
        assert.equal(state.version,'V1.1 Beta');
        ids.set(path,new Set(state.ids));
        state.links.forEach(url => links.add(url));
        if (width===320 && colorScheme==='light') {
          const html = readFileSync('out'+path+'index.html','utf8');
          assert(!/answer-key\.md|tests\/results|web-009b|regression-fix|TASK-006A|\/development\//i.test(html),path);
          sizes.push(statSync('out'+path+'index.html').size);
        }
        if (path==='/gioi-thieu/') {
          const frame = page.frames()[1];
          await frame.waitForSelector('#count',{state:'attached',timeout:4000});
          assert.equal(await frame.locator('#count').textContent(),'1 / 16');
          await frame.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'})));
          assert.equal(await frame.locator('#count').textContent(),'2 / 16');
        }
      }
    }
    console.log('checked',width);
  }
  for (const raw of links) {
    const url = new URL(raw);
    if (url.origin!==base) {
      assert.equal(url.protocol,'https:');
      continue;
    }
    if (url.pathname.startsWith('/toolkit/')) {
      assert.equal((await page.request.get(raw)).status(),200);
      continue;
    }
    const path = url.pathname.replace(/\/?$/, '/');
    assert(ids.has(path),raw);
    if (url.hash) assert(ids.get(path).has(decodeURIComponent(url.hash.slice(1))),raw);
  }
  assert.equal((await page.goto(base+'/missing-beta/')).status(),404);
  assert((await page.locator('main').innerText()).includes('Không tìm thấy trang'));
  assert.deepEqual([...errors],[]);
  console.log('252 renders,',links.size,'distinct links, max HTML bytes',Math.max(...sizes),'404 OK');
} finally {
  await browser.close();
}
