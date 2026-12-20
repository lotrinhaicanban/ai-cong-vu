// Developer-only browser QA for the static export served on localhost.
// Run with Playwright installed in the QA environment; never deployed.
// A failing/absent browser is NOT a successful test.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=new URL(process.argv[2]||'http://127.0.0.1:4173');
assert(['localhost','127.0.0.1','[::1]'].includes(base.hostname),'local-only');
const mode=process.argv[3]||'pilot';
const shard=process.argv[4]===undefined?null:Number(process.argv[4]);
const widths=[390,768,1440];
assert(['default','pilot'].includes(mode),'test mode');
assert(shard===null||mode==='pilot'&&widths.includes(shard),'pilot width shard only');
const tasks=['SK06:minutes','SK07:tracker','SK10:invite','SK06:action-handoff','SK10:clarify','SK09:compare','SK09:handover','SK10:acknowledge','SK08:source-list','SK08:scope-check','SK08:claim-check','SK09:inventory','SK07:week-plan','SK07:deadline-check','SK07:overlap','SK07:dependency','SK07:handoff-report','SK06:agenda','SK06:questions','SK06:decision-log','SK06:follow-up','SK08:effectiveness','SK08:conflict','SK08:questions','SK09:versions','SK09:toc','SK09:duplicate','SK10:reschedule','SK10:rewrite','SK10:faq'];
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
 let count=0;
 try {
  for(const width of shard===null?widths:[shard])for(const colorScheme of ['light','dark']){
   const context=await browser.newContext({viewport:{width,height:900},colorScheme});
   const external=[],errors=[];
   await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==base.origin){external.push(url.origin);return route.abort();}
    return route.continue();
   });
   const page=await context.newPage();
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(new URL('/workspace/',base).href);
   if(mode==='default'){
    await page.getByText('Chưa mở cho học viên.',{exact:false}).waitFor();
    assert.equal(await page.getByRole('button',{name:'Tạo bản nháp'}).count(),0);
    await page.goto(new URL('/lab/',base).href);
    assert.equal(await page.locator('a[href^="/workspace/"]').count(),0);
    count++;
   }else{
    await page.goto(new URL('/workspace/?task=SK04%3Aminutes',base).href);
    await page.getByRole('alert').filter({hasText:'Tác vụ hoặc tham số không hợp lệ'}).waitFor();
    assert.equal(await page.getByRole('button',{name:'Tạo bản nháp'}).count(),0);
    await page.getByText('Trạng thái kết nối 10 Skill',{exact:true}).click();
    await page.getByText('Đang khóa (T13 0/3, T11 0/3 khóa).',{exact:true}).waitFor();
    assert.equal(await page.locator('details[aria-label="Trạng thái kết nối Skill"] a').count(),30);
    for(const blocked of ['SK01:letter','SK08:publish','SK06:dispatch','SK09:delete','SK10:publish']){
     await page.goto(new URL('/workspace/?task='+encodeURIComponent(blocked),base).href);
     await page.getByRole('alert').filter({hasText:'Tác vụ hoặc tham số không hợp lệ'}).waitFor();
     assert.equal(await page.getByRole('button',{name:'Tạo bản nháp'}).count(),0);
    }
    for(const task of tasks){
     await page.goto(new URL('/workspace/?task='+encodeURIComponent(task),base).href);
     const gate=page.getByRole('checkbox');await gate.waitFor();
     assert.equal(await gate.isChecked(),false);
     const run=page.getByRole('button',{name:'Tạo bản nháp'});
     assert.equal(await run.isDisabled(),true);
     assert.equal(await page.getByText('Xem nguồn mẫu trước khi tạo bản nháp',{exact:true}).count(),0);
     await gate.focus();await gate.press('Space');
     const preview=page.getByText('Xem nguồn mẫu trước khi tạo bản nháp',{exact:true});await preview.click();
     assert.equal(await preview.count(),1);
     if(task==='SK07:tracker')await page.getByLabel('Ngày đối chiếu').fill('2026-12-23');
     if(task==='SK07:deadline-check')await page.getByLabel('Ngày đối chiếu',{exact:true}).fill('2026-12-20');
     if(task==='SK10:invite'){await page.getByLabel('Ngày',{exact:true}).fill('2028-02-29');await page.getByLabel('Giờ',{exact:true}).fill('23:59');await page.getByLabel('Phòng giả lập').selectOption('P4');}
     if(task.startsWith('SK08:'))await page.getByLabel('Ngày đối chiếu mô phỏng').fill('2026-12-16');
     if(task.startsWith('SK09:'))await page.getByLabel('Ngày bàn giao khai báo').fill('2028-02-29');
     if(task==='SK10:reschedule'){
      const old=page.getByLabel('Giờ cũ',{exact:true}), next=page.getByLabel('Giờ mới',{exact:true});
      await next.fill('08:00');await run.click();
      await page.getByRole('alert').getByText('Giờ mới phải khác giờ cũ trong mẫu đổi lịch này.').waitFor();
      assert.equal(await page.locator('section[aria-label="Kết quả xử lý"]').count(),0);
      await old.fill('23:59');await next.fill('00:00');
      await page.getByLabel('Ngày',{exact:true}).fill('2028-02-29');
      await page.getByLabel('Phòng giả lập').selectOption('P4');
     }
     if(task==='SK10:rewrite'||task==='SK10:faq'){
      assert.equal(await page.getByRole('textbox').count(),0);
      assert.equal(await page.locator('input[type=file]').count(),0);
     }
     if(task==='SK10:acknowledge'){
      const n=page.getByLabel('Số lượng nhận khai báo',{exact:true});
      await n.fill('1001');await run.click();assert.equal(await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
      assert.equal(await n.evaluate(el=>el.validity.rangeOverflow),true);
      await n.fill('0');await page.getByLabel('Ngày nhận',{exact:true}).fill('2028-02-29');
     }
     await run.click();
     await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
     if(task==='SK06:minutes')await page.getByRole('heading',{name:'Đề xuất (không phải kết luận)'}).waitFor();
     if(task==='SK07:tracker')await page.getByText('Nợ kiểm định SK03 — giữ nguyên',{exact:false}).waitFor();
     if(task==='SK10:invite')assert((await page.locator('pre').innerText()).includes('2028-02-29'));
     if(task==='SK06:action-handoff'){
      await page.getByRole('heading',{name:'Giữ lại — không đưa vào bàn giao'}).waitFor();
      await page.getByText('Chưa xác nhận · Chưa cho phép bàn giao · Thiếu chủ trì · Thiếu hạn',{exact:true}).waitFor();
      await page.locator('section[aria-label="Kết quả xử lý"]').getByText('Điều kiện: nếu đủ nhãn',{exact:false}).waitFor();
     }
     if(task==='SK10:clarify'){
      await page.getByText('Chưa xác nhận: Hạn. Không tự điền.',{exact:true}).waitFor();
      assert((await page.locator('pre').innerText()).includes('Kỳ báo cáo'));
     }
     if(task==='SK08:source-list'){
      await page.getByRole('heading',{name:'Danh mục nguồn tham khảo — chưa xác minh'}).waitFor();
      await page.getByText('S03 · Chưa có tên nguồn',{exact:true}).waitFor();
      await page.getByText('Thiếu metadata nguồn',{exact:true}).waitFor();
     }
     if(task==='SK08:scope-check'){
      await page.getByRole('heading',{name:'Đối chiếu phạm vi — không kết luận áp dụng'}).waitFor();
      await page.getByText('C04 · R-B',{exact:true}).waitFor();
      await page.getByText('Khác chữ khai báo · Khác chữ, cần rà',{exact:true}).waitFor();
     }
     if(task==='SK08:claim-check'){
      await page.getByRole('heading',{name:'Nhận định cần kiểm chứng — chưa xác minh ý nghĩa'}).waitFor();
      await page.getByText('Có trích dẫn, chưa xác minh ý nghĩa · C03',{exact:true}).waitFor();
      await page.getByText('Chưa xác minh, cần rà · Không có trích dẫn',{exact:true}).waitFor();
      await page.getByText('Bảng trích dẫn và vị trí ký tự',{exact:true}).click();
      await page.getByText('Khoảng ký tự (Unicode, không gồm điểm cuối):',{exact:false}).first().waitFor();
     }
     if(task==='SK09:inventory'){
      await page.getByRole('heading',{name:'Danh mục dự kiến (5)'}).waitFor();
      await page.getByRole('heading',{name:'Danh mục nhận khai báo (7)'}).waitFor();
      await page.getByText('D007 · a.txt',{exact:true}).waitFor();
     }
     if(task==='SK09:compare'||task==='SK09:handover'){
      await page.getByText('Thiếu: E002 · B.txt',{exact:true}).waitFor();
      await page.getByText('Ngoài dự kiến: D006 · X.txt',{exact:true}).waitFor();
      await page.getByRole('row').filter({hasText:'Hash khai báo không khớp'}).waitFor();
      await page.getByText('Cùng tên, khác hash khai báo · D002, D003 · C.txt, C.txt',{exact:true}).waitFor();
      if(task==='SK09:handover'){
       await page.getByRole('heading',{name:'Danh mục bàn giao — chưa chấp nhận'}).waitFor();
       await page.getByText('0 mục đã duyệt.',{exact:false}).waitFor();
      }
     }
     if(task==='SK10:acknowledge'){
      const msg=await page.locator('pre').innerText();
      assert(msg.includes('Số lượng nhận khai báo: 0')&&msg.includes('2028-02-29')&&msg.includes('không đồng nghĩa đã kiểm hoặc chấp nhận'));
      await page.getByLabel('Số lượng nhận khai báo',{exact:true}).fill('2');
      assert.equal(await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
     }
     const planner=page.getByRole('region',{name:'Kết quả xử lý'});
     if(task==='SK07:week-plan'){
      await planner.getByRole('heading',{name:'Kế hoạch tuần',exact:true}).waitFor();
      await planner.getByText('4 việc có hạn trong kỳ; không phải số việc đã hoàn thành.',{exact:true}).waitFor();
      await planner.getByText('Điều kiện: nếu đủ nhãn',{exact:true}).waitFor();
     }
     if(task==='SK07:deadline-check'){
      const cutoff=page.getByLabel('Ngày đối chiếu',{exact:true});
      await planner.getByText('NV-H · Đến hạn hôm nay',{exact:true}).waitFor();
      for(const [day,text] of [['2026-12-19','Chưa đến hạn'],['2026-12-21','Quá hạn · cần rà soát']]){
       await cutoff.fill(day);assert.equal(await planner.count(),0);await run.click();
       await planner.getByText('NV-H · '+text,{exact:true}).waitFor();
       await planner.getByText('Điều kiện: nếu đủ nhãn',{exact:true}).waitFor();
      }
      await planner.getByText(/Giờ ghi trong nguồn: 16:00/).first().waitFor();
     }
     if(task==='SK07:overlap')await planner.getByText('L1 và L2 · P1 · Trùng 15 phút',{exact:true}).waitFor();
     if(task==='SK07:dependency')await planner.getByText('NV-D: việc đi trước NV-F chưa xác nhận hoặc chưa rõ.',{exact:true}).waitFor();
     if(task==='SK07:handoff-report'){
      await planner.getByText('Đã hoàn thành theo nguồn',{exact:true}).waitFor();
      await planner.getByText('Hoàn thành theo nguồn: 1',{exact:true}).waitFor();
      await planner.getByText('NV-B · Hoàn thành theo nguồn',{exact:true}).waitFor();
     }
     if(task==='SK06:agenda'){
      const end=page.getByLabel('Kết thúc',{exact:true});
      await planner.getByText('Vừa đủ khung giờ.',{exact:true}).waitFor();
      await end.fill('08:20');assert.equal(await planner.count(),0);await run.click();
      await planner.getByText('Vượt khung 10 phút.',{exact:true}).waitFor();
      assert.equal(await planner.getByText('Cập nhật · 10 phút',{exact:true}).count(),1);
      await end.fill('08:40');await run.click();
      await planner.getByText('Còn trống 10 phút.',{exact:true}).waitFor();
      await end.fill('08:00');await run.click();
      await page.getByRole('alert').filter({hasText:'Giờ kết thúc phải sau giờ bắt đầu'}).waitFor();
      assert.equal(await planner.count(),0);
      await end.fill('08:30');await run.click();await planner.getByText('Vừa đủ khung giờ.',{exact:true}).waitFor();
     }
     if(task==='SK06:questions'){
      await planner.getByRole('heading',{name:'Câu hỏi cần làm rõ',exact:true}).waitFor();
      await planner.getByText('S01-D002',{exact:false}).first().waitFor();
     }
     if(task==='SK06:decision-log'){
      const decision=planner.locator('section').filter({has:page.getByRole('heading',{name:'Đã xác nhận trong mẫu',exact:true})});
      await decision.getByText('M03',{exact:true}).waitFor();
      assert.equal(await decision.getByText('M02',{exact:true}).count(),0);
      await planner.locator('section').filter({has:page.getByRole('heading',{name:'Đề xuất chưa phải kết luận',exact:true})}).getByText('M02',{exact:true}).waitFor();
     }
     if(task==='SK06:follow-up'){
      await planner.getByRole('heading',{name:'Việc giữ lại, chưa chuyển giao',exact:true}).waitFor();
      await planner.getByText('M05 · Chưa xác nhận · Chưa cho phép bàn giao · Thiếu chủ trì · Thiếu hạn',{exact:true}).waitFor();
      assert.equal(await planner.getByRole('button',{name:/Gửi/}).count(),0);
     }
     if(task==='SK08:effectiveness'){
      const day=page.getByLabel('Ngày đối chiếu mô phỏng',{exact:true});
      await planner.getByText('C03 · Trong khoảng ngày khai báo',{exact:true}).waitFor();
      await planner.getByText('C05 · Chưa đủ mốc ngày để so',{exact:true}).waitFor();
      for(const [date,label] of [['2026-11-30','Trước'],['2027-01-01','Sau']]){
       await day.fill(date);assert.equal(await planner.count(),0);await run.click();
       await planner.getByText('C03 · '+label+' khoảng ngày khai báo',{exact:true}).waitFor();
      }
     }
     if(task==='SK08:conflict'){
      await planner.getByRole('heading',{name:'Khác biệt giữa các giá trị khai báo'}).waitFor();
      await planner.getByText(/^C02: 3/).waitFor();await planner.getByText(/^C05: Chưa rõ/).waitFor();
     }
     if(task==='SK08:questions'){
      await planner.getByRole('heading',{name:'Câu hỏi cần xác minh',exact:true}).waitFor();
      await planner.getByText('14 câu hỏi gợi ý; không phải nhận định đã được xác minh.',{exact:true}).waitFor();
     }
     if(task==='SK09:versions'){
      await planner.getByText('Nhóm SERIES-C',{exact:true}).waitFor();
      await planner.getByText(/Cùng nhãn, khác hash khai báo/).waitFor();
      await planner.getByText(/Chưa chọn bản chính thức/).waitFor();
     }
     if(task==='SK09:toc'){
      await planner.getByText(/P001\/P002: Chồng lấn 1 trang khai báo/).waitFor();
      await planner.getByText('Chưa rõ trang cuối',{exact:true}).waitFor();
     }
     if(task==='SK09:duplicate'){
      await planner.getByText('Trùng hash khai báo',{exact:true}).waitFor();
      await planner.getByText(/D001, D007/).waitFor();
      assert.equal(await planner.getByRole('button',{name:/Xóa|Gộp/}).count(),0);
     }
     if(task==='SK10:reschedule'){
      await planner.getByRole('heading',{name:'Thông báo đổi lịch — dự thảo'}).waitFor();
      const draft=await planner.locator('pre').innerText();
      assert(draft.includes('Lịch cũ: 2028-02-29 23:59 | Phòng: P4'));
      assert(draft.includes('Lịch mới: 2028-02-29 00:00 | Phòng: P4'));
      assert(draft.includes('Chưa xác nhận duyệt')&&!draft.includes('2028-03-01'));
     }
     if(task==='SK10:rewrite'||task==='SK10:faq'){
      const rewrite=task==='SK10:rewrite';
      await planner.getByRole('heading',{name:rewrite?'Câu gốc để biên tập':'Hỏi đáp từ nguồn mô phỏng',exact:true}).waitFor();
      const draft=await planner.locator('pre').innerText();
      assert(draft.includes(rewrite?'Đề nghị Tổ B cập nhật bảng tổng hợp giả lập.':'DỰ THẢO — không phải quy định'));
      if(!rewrite)assert(draft.includes('Nguồn: S01-D001')&&draft.includes('Lưu bản nháp ở đâu?'));
      const proof=planner.getByText('Nguồn S01-D001',{exact:true});
      await proof.click();
      await planner.locator('blockquote').waitFor();
      assert(draft.includes(await planner.locator('blockquote').innerText()));
      assert.equal(await planner.getByRole('button',{name:/Gửi|Phát hành|Phê duyệt/}).count(),0);
     }
     const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
     assert(!overflow,'page overflow '+width+' '+task);
     await gate.uncheck();assert.equal(await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
     assert.equal(await run.isDisabled(),true);
     assert.equal(await preview.count(),0);
     await page.getByRole('button',{name:'Đặt lại'}).click();
     count++;
    }
    await page.goto(new URL('/workspace/?task=SK06%3Aminutes',base).href);
    await page.getByRole('checkbox').check();
    await page.getByRole('button',{name:'Tạo bản nháp'}).click();
    await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
    await page.getByRole('link',{name:'Bước thực hành tiếp theo'}).click();
    await page.waitForURL('**/workspace/?task=SK06%3Aaction-handoff');
    await page.getByRole('heading',{name:'Lọc nhiệm vụ bàn giao',exact:true}).waitFor();
    assert.equal(await page.getByRole('checkbox').isChecked(),false);
    assert.equal(await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
    await page.goto(new URL('/workspace/?task=SK09%3Acompare',base).href);
    await page.getByRole('checkbox').check();
    await page.getByRole('button',{name:'Tạo bản nháp'}).click();
    await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
    await page.getByRole('link',{name:'Bước thực hành tiếp theo'}).click();
    await page.waitForURL('**/workspace/?task=SK09%3Ahandover');
    await page.getByRole('heading',{name:'Danh mục bàn giao',exact:true}).waitFor();
    assert.equal(await page.getByRole('checkbox').isChecked(),false);
    assert.equal(await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
    await page.goto(new URL('/workspace/?task=SK08%3Aclaim-check',base).href);
    await page.getByRole('checkbox').check();
    await page.getByRole('button',{name:'Tạo bản nháp'}).click();
    await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).waitFor();
    await page.getByRole('link',{name:'Bước thực hành tiếp theo'}).click();
    await page.waitForURL('**/workspace/?task=SK09%3Ainventory');
    assert.equal(await page.getByRole('checkbox').isChecked(),false);
    assert.equal(await page.getByText('DỰ THẢO — CHƯA DUYỆT',{exact:true}).count(),0);
    await page.goto(new URL('/lab/',base).href);await page.locator('a[href="/workspace/"]').first().waitFor();
    for(const [slug,task] of [['b07-su-dung-ai-skill',tasks[0]],['b02-giao-viec-cho-ai',tasks[1]],['b01-lam-quen-ai',tasks[2]],['b08-thuc-hanh-tong-hop',tasks[4]]]){
     await page.goto(new URL('/learn/'+slug+'/#muc-3',base).href);await page.locator('a[href="/workspace/?task='+encodeURIComponent(task)+'"]').waitFor();
    }
    await page.goto(new URL('/ung-dung/',base).href);
    for(const task of tasks.filter(t=>(!t.startsWith('SK07:')||t==='SK07:tracker')&&!['SK06:action-handoff','SK09:handover','SK08:source-list','SK09:inventory','SK06:agenda','SK06:questions','SK06:decision-log','SK06:follow-up','SK08:effectiveness','SK08:conflict','SK08:questions','SK09:versions','SK09:toc','SK09:duplicate','SK10:faq'].includes(t)))assert.equal(await page.locator('a[href="/workspace/?task='+encodeURIComponent(task)+'"]').count(),1);
   }
   for(const path of ['/toolkit/sk04.zip','/toolkit/sk04-prompt.txt'])assert.equal((await context.request.get(new URL(path,base).href)).status(),404);
   assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
   await context.close();
  }
 }finally{await browser.close();}
 assert.equal(count,(shard===null?widths.length:1)*2*(mode==='default'?1:tasks.length));
 console.log('Browser QA cases:',count,mode,shard??'all widths');
})().catch(e=>{console.error(e);process.exitCode=1;});
