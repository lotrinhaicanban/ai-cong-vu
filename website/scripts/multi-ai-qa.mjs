import {readFileSync} from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import config from '../vercel.json' with {type:'json'};
import skills from '../content/skills.json' with {type:'json'};
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3311';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
assert.equal(config.git.deploymentEnabled['codex/web-011-multi-ai'],false);
const urls = {ChatGPT:'https://chatgpt.com/', Claude:'https://claude.ai/', Gemini:'https://gemini.google.com/app'};
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
try {
  const page = await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:960}});
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', req => { if (new URL(req.url()).origin !== base) errors.push(req.url()); });
  await page.addInitScript(() => Object.defineProperty(navigator,'clipboard',{value:{
    writeText:async text => {window.copied=text;}
  }}));
  await page.goto(base+'/ung-dung/');
  const status=page.locator('[role=search] select').last();
  for (const [index,count] of [[1,4],[2,25],[3,1],[0,30]]) {
    await status.selectOption({index});
    assert.equal(await page.locator('[data-app]').count(),count);
  }
  const shot=async name=>{ if(process.env.QA_DIR) await page.screenshot({path:process.env.QA_DIR+'/'+name+'.png'}); };
  await shot('desktop');
  const modal=page.locator('dialog');
  const copy=modal.locator('.copy-control button');
  const ready=modal.locator('input').first();
  const sample=modal.locator('textarea').first();
  for(let i=1;i<=30;i++){
    const id='UD'+String(i).padStart(2,'0');
    await page.getByRole('searchbox').fill(id);
    assert.equal(await page.locator('[data-app]').count(),1);
    const launch=page.locator('[data-app] button');
    await launch.focus();
    await page.keyboard.press('Enter');
    await modal.waitFor();
    assert.equal(await modal.locator('.copy-control,a[target]').count(),0);
    if(i===4){
      assert.equal(await modal.locator('textarea,select').count(),0);
      assert.equal(await modal.locator('a').getAttribute('href'),'/toolkit/sk04-form.md');
    } else {
      const source=await sample.inputValue();
      assert(source.trim() && (i===9 || !source.includes('Trích đoạn giả lập của dự thảo')));
      const fields=modal.locator('textarea');
      assert(await fields.count()>=2);
      for(const field of await fields.all()){
        const value=await field.inputValue();
        assert(value.trim());
        await field.fill('');
        assert(await ready.isDisabled());
        await field.fill(value);
      }
      await sample.fill('   ');
      assert(await ready.isDisabled());
      const changed=source+' · Đắk Lắk';
      await sample.fill(changed);
      await ready.check();
      let original;
      for(const [name,url] of Object.entries(urls)){
        await modal.getByRole('button',{name,exact:true}).click();
        assert.equal(await modal.locator('a[target]').getAttribute('href'),url);
        await copy.click();
        const text=await page.evaluate(()=>window.copied);
        assert(text.includes(JSON.stringify(changed)));
        assert.equal(text,original??text);
        original=text;
      }
      await modal.locator('summary').last().click();
      const rows=modal.locator('section select');
      assert.equal(await rows.count(),12);
      await rows.first().selectOption('Có');
      await modal.locator('section textarea').first().fill('TEST_NOTE');
      if(i===1){
        await modal.locator('section input').first().fill('=1+1');
        await modal.locator('input[type=datetime-local]').first().fill('2026-12-14T10:15');
        await modal.locator('section textarea').first().fill('~~~\n+1\t@SUM -1 <img> Đắk');
        const file=page.waitForEvent('download');
        await modal.getByText('Tải phiếu Markdown').click();
        const download=await file;
        assert.equal(download.suggestedFilename(),'UD01-quan-sat.md');
        const md=readFileSync(await download.path(),'utf8');
        assert(md.includes('Model · =1+1') && md.includes('2026-12-14T10:15') && md.includes('Đắk'));
        assert(Object.keys(urls).every(n=>md.includes(n)));
        assert.equal(md.match(/~~~/g).length,2);
        assert(!/^[=+@-]|\t/m.test(md) && !md.includes(source.slice(0,20)) && !md.includes('Nguồn giả lập'));
        await modal.getByText('Xóa kết quả').click();
        await modal.getByText('Đã xóa phiếu trên trang.').waitFor();
        assert.deepEqual(await rows.evaluateAll(nodes=>nodes.map(el=>el.value)),Array(12).fill('Chưa thử'));
        assert.deepEqual(await modal.locator('section input,section textarea').evaluateAll(nodes=>nodes.map(el=>el.value)),Array(9).fill(''));
        assert.equal(await modal.locator('section input').first().inputValue(),'');
      }
      await sample.fill('Thay đổi giả lập');
      assert.equal(await copy.count(),0);
      await modal.getByRole('button',{name:'Đặt lại',exact:true}).click();
      assert.equal(await sample.inputValue(),source);
      assert(!await ready.isChecked());
    }
    await page.keyboard.press('Escape');
    await modal.waitFor({state:'detached'});
  }
  console.log('30 apps, 3 statuses, 29 × 3 copies, gate, reset, comparison, UD04 manual');
  assert.deepEqual(await page.evaluate(()=>Object.values(localStorage)),['gemini']);
  for(const path of ['/learn/','/learn/b01-lam-quen-ai/','/skills/',...skills.map(s=>'/skills/'+s.slug+'/'),'/lab/?skill=SK01&lesson=B03','/lab/?skill=SK04&lesson=B04']){
    await page.goto(base+path);
    if(path.startsWith('/learn/b01-')) await page.getByRole('link',{name:'Bắt đầu thực hành'}).click();
    if(path.includes('sk04-')) {assert.equal(await page.locator('.copy-control').count(),0);continue;}
    await page.locator('.platform-picker [aria-pressed=true]').filter({hasText:'Gemini'}).first().waitFor();
    if(path.startsWith('/lab')) await page.locator('#permission').check();
    if(path.includes('SK04')) assert.equal(await page.locator('[data-platform],.copy-control').count(),0);
    else if(path.includes('/sk0')||path.startsWith('/lab')) {
      assert.equal(await page.locator('[data-platform]').getAttribute('href'),urls.Gemini);
      await page.locator('.copy-control button').first().click();
      assert((await page.evaluate(()=>window.copied)).includes('## Hướng dẫn tự chứa'));
    }
  }
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}}));
  await page.setViewportSize({width:360,height:800});
  await page.emulateMedia({colorScheme:'dark'});
  await page.goto(base+'/ung-dung/');
  await page.getByText(/Không lưu được lựa chọn/).waitFor();
  await page.getByRole('button',{name:'Claude'}).click();
  await page.locator('[data-app=UD10] button').click();
  await ready.check();
  assert.equal(await modal.locator('[data-platform]').getAttribute('href'),urls.Claude);
  await modal.evaluate(el=>el.scrollTop=0);
  await shot('mobile-dark');
  await modal.locator('summary').last().click();
  for(const colorScheme of ['light','dark']) for(const width of [320,360,390,430,768,1440]){
    await page.emulateMedia({colorScheme});
    await page.setViewportSize({width,height:860});
    await modal.locator('section').first().scrollIntoViewIfNeeded();
    assert(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth),String(width));
  }
  await modal.locator('section').first().scrollIntoViewIfNeeded();
  await shot('comparison');
  await page.emulateMedia({colorScheme:'light'});
  await modal.evaluate(el=>el.scrollTop=0);
  await shot('desktop-form');
  await page.evaluate(()=>{ navigator.clipboard.writeText=async()=>{throw Error('denied');}; });
  await copy.click();
  await modal.locator('.copy-control .error').waitFor();
  await modal.getByText('Đóng',{exact:true}).click();
  await modal.waitFor({state:'detached'});
  for (const name of Object.keys(urls)){
    await page.getByRole('button',{name,exact:true}).click();
    await page.locator('[data-app=UD04] button').click();
    await modal.waitFor();
    assert.equal(await modal.locator('textarea,select,.copy-control,a[target]').count(),0);
    await page.keyboard.press('Escape');
  }
  assert.deepEqual(errors,[]);
  console.log('Persistence, blocked storage, no external requests, Skill and lab links, responsive dialogs OK');
}finally{await browser.close();}
