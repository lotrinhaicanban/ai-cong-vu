// Run against the static export with Playwright available on NODE_PATH.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import lessons from '../content/lessons.json' with { type: 'json' };
import skills from '../content/skills.json' with { type: 'json' };

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3216';
const pairs = [[1,3],[2,2],[2,5],[3,7],[4,4]];
const errors = [];

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const page = await browser.newPage({ permissions: ['clipboard-read','clipboard-write'], reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (new URL(r.url()).origin !== base) errors.push(r.url()); });
    const open = async query => {
      assert.equal((await page.goto(base + '/lab/?' + query)).status(), 200);
      await page.waitForSelector('#task');
    };
    const select = page.locator('#task');
    const permission = page.locator('#permission');
    const copy = page.locator('.copy-control button');
    const checks = page.locator('.lab input:not(#permission)');
    const validate = async (s,l) => {
      assert.equal(await permission.isChecked(),false);
      assert.equal(await copy.count(),0);
      assert.equal(await page.locator('.lab pre').first().textContent(), lessons[l-1].data);
      await permission.focus();
      await page.keyboard.press('Space');
      if (s === 4) {
        await page.getByText('Tự đối chiếu trên biểu mẫu', { exact: false }).waitFor();
        assert.equal(await page.locator('.lab .copy-control, .lab a[target="_blank"]').count(), 0);
        assert.equal(await page.locator('.lab pre').count(), 1);
        assert.equal(await page.locator('.lab a[download]').getAttribute('href'), '/toolkit/sk04-form.md');
        assert(!(await page.locator('.lab').innerText()).includes('Hướng dẫn tự chứa'));
      } else {
        await copy.first().waitFor();
        assert.equal(await page.locator('.lab a[target="_blank"]').getAttribute('href'),'https://chatgpt.com/');
        for(const [i,value] of [s ? skills[s-1].prompt.match(/## Hướng dẫn tự chứa[\s\S]*?(?=## Sau khi nhận)/)[0].trim() : lessons[l-1].prompt, lessons[l-1].data].entries()){
          await copy.nth(i).click();
          await page.locator('.copy-control .success').nth(i).waitFor();
          assert.equal((await page.evaluate(()=>navigator.clipboard.readText())).replace(/\r\n/g,'\n'),value);
        }
      }
      assert.equal(await checks.count(),3);
      for(const box of await checks.all()) await box.check();
      await page.getByText(/Đã tự kiểm 3\/3/).waitFor();
      await page.getByText('Làm lại tự kiểm').click();
      await page.getByText(/Đã tự kiểm 0\/3/).waitFor();
      await checks.first().check();
    };
    for (let s=1;s<=5;s++) for(let l=1;l<=8;l++){
      await open('lesson=B0'+l+'&skill=SK0'+s);
      if(pairs.some(([a,b])=>a===s && b===l)) await validate(s,l);
      else {
        assert.equal(await select.inputValue(),'');
        assert.equal(await page.locator('.lab pre,.lab input,.lab button').count(),0);
      }
    }
    for(const q of ['skill=SK00','lesson=B09','lesson=B01&lesson=B01','skill=SK03&skill=SK01','lesson=B01&x=1','lesson=','skill=__proto__']){
      await open(q);
      assert.equal(await select.inputValue(),'');
    }
    for(const [i,item] of [...lessons,...skills].entries()){
      const lesson = i<8;
      await page.goto(base+(lesson?'/learn/':'/skills/')+item.slug+'/');
      await page.locator('main a[href*="/lab/?"]').click();
      await select.waitFor();
      if(lesson){
        assert.equal(await select.inputValue(),'lesson=B0'+(i+1));
        await validate(0,i+1);
      }else if(i===12){
        await page.getByText(/Chưa có công văn/).waitFor();
        assert.equal(await permission.count(),0);
      }else assert((await select.inputValue()).startsWith('skill=SK0'+(i-7)+'&'));
    }
    await open('skill=SK04');
    await validate(4,4);
    await select.selectOption('lesson=B04');
    await page.locator('.lab strong').filter({hasText:/^B04/}).waitFor();
    await validate(0,4);
    await select.selectOption('skill=SK04&lesson=B04');
    await page.locator('.lab strong').filter({hasText:/^SK04/}).waitFor();
    await validate(4,4);
    await permission.uncheck();
    assert.equal(await page.locator('.lab a[download]').count(),0);
    await select.selectOption('skill=SK01&lesson=B03');
    await page.locator('.lab strong').filter({hasText:/^SK01/}).waitFor();
    await permission.check();
    await checks.first().check();
    await select.selectOption('lesson=B03');
    await page.locator('.lab strong').filter({hasText:/^B03/}).waitFor();
    assert.equal(await permission.isChecked(),false);
    await permission.check();
    assert.equal(await checks.first().isChecked(),false);
    assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),[]);
    await page.evaluate(()=>Object.defineProperty(navigator.clipboard,'writeText',{value:async()=>{throw Error('denied')}}));
    for (const button of await copy.all()) await button.click();
    assert.equal(await page.locator('.copy-control .error').count(),2);
    for(const details of await page.locator('.lab-grid summary').all()) await details.click();
    for(const colorScheme of ['light','dark']){
      await page.emulateMedia({colorScheme});
      for (const width of [320,360,390,430,768,1440]){
        await page.setViewportSize({width,height:900});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      }
    }
    await permission.uncheck();
    assert.equal(await copy.count(),0);
    assert.deepEqual(errors,[]);
    console.log('40 pairs, 7 malformed, 13 links, SK04 form only, 26 clipboard reads including B04 switch, reset, denial, keyboard, 12 expanded views OK',base);
  } finally { await browser.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
