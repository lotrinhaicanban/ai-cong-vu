'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { makeRequest, verifyResult } from '../../lib/workspace/engine';
import type { Fields, Result } from '../../lib/workspace/engine';
import { isTask, tasks } from '../../lib/workspace/registry';
import type { TaskId } from '../../lib/workspace/registry';
import bridge from '../../lib/workspace/bridge.json';
import fixtures from '../../lib/workspace/fixtures.json';
import styles from './workspace.module.css';
import WorkflowPanel from './workflow-panel';

const descriptions: Record<TaskId,string> = {
  'SK08:effectiveness':'So ngày đối chiếu với khoảng được khai báo. Không kết luận văn bản có hiệu lực.',
  'SK08:conflict':'Đặt các giá trị khác nhau cạnh nguồn mô phỏng; không chọn nguồn ưu tiên.',
  'SK08:questions':'Xem câu hỏi cần làm rõ trước khi dùng nhận định, phạm vi hoặc mốc ngày.',
  'SK09:versions':'Đối chiếu nhãn và hash khai báo theo nhóm; không chọn phiên bản chính thức.',
  'SK09:toc':'Rà khoảng trang khai báo, mục thiếu trang cuối và phần chồng lấn; không mở tệp.',
  'SK09:duplicate':'Phân biệt dấu hiệu cùng tên, cùng hash khai báo và tên gần giống; không xóa tệp.',
  'SK08:source-list':'Lập danh mục nguồn mô phỏng, nhận diện metadata thiếu và ngày kiểm khai báo.',
  'SK08:scope-check':'So phạm vi theo đúng chữ đã khai báo, không xác định áp dụng pháp luật.',
  'SK08:claim-check':'Đối chiếu nhận định với trích dẫn; giữ khác biệt và phần chưa có nguồn.',
  'SK09:inventory':'Lập danh mục dự kiến và nhận khai báo; không đọc tệp thực.',
  'SK06:agenda':'Kiểm tổng số phút trong khung giờ họp; đổi các giá trị mô phỏng để xem đủ, còn dư hay vượt.',
  'SK06:questions':'Tìm đề xuất và việc chưa xác nhận, rồi chuẩn bị câu hỏi dựa trên nguồn.',
  'SK06:decision-log':'Tách kết luận đã xác nhận khỏi đề xuất và nội dung còn mở.',
  'SK06:follow-up':'Soạn danh sách điều cần hỏi lại sau họp, không giao việc hay gửi nhắc tự động.',
  'SK06:minutes':'Tách đề xuất, kết luận và việc chờ xác nhận từ ghi chú họp mẫu.',
  'SK06:action-handoff':'Tách việc đủ đầu vào rà soát và việc phải giữ lại; không tự giao nhiệm vụ.',
  'SK10:reschedule':'Đối chiếu giờ cũ và giờ mới trước khi soạn thông báo; không đổi lịch thật hoặc gửi.',
  'SK10:rewrite':'Kiểm câu gốc, người nhận và mức độ đề nghị trước khi tự biên tập. Bản mẫu giữ nguyên câu gốc.',
  'SK10:faq':'Ghép câu hỏi với đoạn trích nguyên văn và mã nguồn. Không suy ra quy định.',
  'SK10:clarify':'Soạn đề nghị bổ sung trường còn thiếu, không tự đặt hạn hoặc gửi thư.',
  'SK07:week-plan':'Xem các việc có hạn trong kỳ và những việc chưa thể xếp kế hoạch.',
  'SK07:deadline-check':'Kiểm tra hạn theo ngày đối chiếu của tình huống mô phỏng.',
  'SK07:overlap':'Đối chiếu giờ và tài nguyên trong lịch mẫu; không tự dời lịch.',
  'SK07:dependency':'Xem việc nào phải chờ đầu việc khác và vì sao.',
  'SK07:handoff-report':'Tách số việc có hạn trong kỳ khỏi số việc đã hoàn thành theo nguồn.',
  'SK07:tracker':'Đối chiếu hạn, chủ trì, trạng thái và việc chưa đủ bằng chứng.',
  'SK10:invite':'Tạo thư mời nội bộ, giữ đúng người nhận và lịch đã khai báo.',
  'SK09:compare':'So danh mục dự kiến và nhận khai báo; tìm thiếu, thừa, trùng và hash cần rà.',
  'SK09:handover':'Lập danh mục dự thảo, phân biệt đã khai báo nhận, kiểm và chưa duyệt.',
  'SK10:acknowledge':'Soạn ghi nhận số lượng nhận khai báo, không xác nhận hồ sơ đã được kiểm hay chấp nhận.',
};
const flagText: Record<string,string> = {UNKNOWN_DUE:'Chưa rõ hạn',DONE_INPUT:'Đã hoàn thành theo đầu vào',PAST_DUE_REVIEW:'Quá hạn · cần rà soát',DUE_TODAY:'Đến hạn hôm nay',UPCOMING:'Chưa đến hạn'};
const statusText: Record<string,string> = {not_started:'Chưa bắt đầu',in_progress:'Đang thực hiện',blocked:'Đang vướng',done:'Hoàn thành theo nguồn',unknown:'Chưa rõ'};
const lessonReturn: Record<TaskId,string> = {"SK10:reschedule":"b08-thuc-hanh-tong-hop","SK10:rewrite":"b08-thuc-hanh-tong-hop","SK10:faq":"b08-thuc-hanh-tong-hop","SK08:effectiveness":"b08-thuc-hanh-tong-hop","SK08:conflict":"b08-thuc-hanh-tong-hop","SK08:questions":"b08-thuc-hanh-tong-hop","SK09:versions":"b08-thuc-hanh-tong-hop","SK09:toc":"b08-thuc-hanh-tong-hop","SK09:duplicate":"b08-thuc-hanh-tong-hop","SK06:agenda":"b07-su-dung-ai-skill","SK06:questions":"b07-su-dung-ai-skill","SK06:decision-log":"b07-su-dung-ai-skill","SK06:follow-up":"b07-su-dung-ai-skill","SK07:week-plan":"b02-giao-viec-cho-ai","SK07:deadline-check":"b02-giao-viec-cho-ai","SK07:overlap":"b02-giao-viec-cho-ai","SK07:dependency":"b02-giao-viec-cho-ai","SK07:handoff-report":"b02-giao-viec-cho-ai","SK08:source-list":"b08-thuc-hanh-tong-hop","SK08:scope-check":"b08-thuc-hanh-tong-hop","SK08:claim-check":"b08-thuc-hanh-tong-hop","SK09:inventory":"b08-thuc-hanh-tong-hop","SK06:minutes": "b07-su-dung-ai-skill", "SK06:action-handoff": "b07-su-dung-ai-skill", "SK10:clarify": "b08-thuc-hanh-tong-hop", "SK07:tracker": "b02-giao-viec-cho-ai", "SK10:invite": "b01-lam-quen-ai", "SK09:compare":"b08-thuc-hanh-tong-hop","SK09:handover":"b08-thuc-hanh-tong-hop","SK10:acknowledge":"b08-thuc-hanh-tong-hop"};
const pilotCount=Object.keys(tasks).length;
const pendingCount=bridge.tasks.filter(t=>t.state==='NOT_CONNECTED').length;
const blockedCount=bridge.tasks.filter(t=>t.state==='LEGACY_ALIAS_BLOCKED').length;
const href=(id:TaskId)=>'/workspace/?task='+encodeURIComponent(id);
const defaults=(id:TaskId):Record<string,string>=>Object.fromEntries(tasks[id].fields.map(f=>[f.path,String(f.default)]));
const labels: Record<string,string>={sender:'Người gửi',recipient:'Người nhận',date:'Ngày',time:'Giờ',room:'Phòng',topic:'Nội dung',request_level:'Mức độ đề nghị',requested_fields:'Thông tin đề nghị bổ sung',deadline_date:'Hạn',document:'Tài liệu',received:'Số lượng nhận khai báo',approval:'Tình trạng duyệt',old_time:'Giờ cũ',new_time:'Giờ mới',original_text:'Câu gốc',items:'Câu hỏi và trích dẫn',source_status:'Trạng thái nguồn'};

const messageLabels: Record<string,string> = {not_reviewed:'Chưa duyệt',draft:'Dự thảo (không phải quy định)',training_reference:'Tham khảo đào tạo',inform:'Thông tin',request:'Đề nghị',reminder:'Nhắc'};
type DisplayValue=string|number|(string|{question:string;answer:string})[];
const display=(v:DisplayValue)=>Array.isArray(v)?v.map(x=>typeof x==='string'?x:x.question+' → '+x.answer).join('; '):messageLabels[String(v)]??String(v);
const communicationHeadings:Record<string,string>={invite:'Thư mời nội bộ',clarify:'Yêu cầu bổ sung thông tin',acknowledge:'Xác nhận tiếp nhận — dự thảo',reschedule:'Thông báo đổi lịch — dự thảo',rewrite:'Câu gốc để biên tập',faq:'Hỏi đáp từ nguồn mô phỏng'};
const communicationNotes:Record<string,string>={reschedule:'Ngày và phòng dùng chung cho cả hai lịch mô phỏng. Hãy đặt giờ mới khác giờ cũ.',rewrite:'Mẫu chỉ đưa câu gốc và phần cần bảo toàn để bạn đối chiếu. Không tự viết lại, thêm nghĩa vụ hay thay giọng điệu.',faq:'Chỉ hiển thị câu trả lời có trích dẫn trong mẫu. Nguồn dự thảo không phải quy định.'};
const dossierFlags:Record<string,string>={AMBIGUOUS_NAME_REVIEW:'Tên trùng, cần phân biệt',HASH_UNKNOWN_REVIEW:'Hash chưa rõ',DECLARED_HASH_MATCH_REVIEW:'Hash khai báo khớp, chưa kiểm byte',DECLARED_HASH_MISMATCH_REVIEW:'Hash khai báo không khớp',NAME_DIFF_DECLARED_HASH_REVIEW:'Cùng tên, khác hash khai báo',DUPLICATE_EXACT_NAME_REVIEW:'Trùng tên nguyên bản',DUPLICATE_DECLARED_HASH_REVIEW:'Trùng hash khai báo',CASE_OR_UNICODE_ALIAS_REVIEW:'Tên khác cách viết cần rà',RECEIVED_DECLARED:'Đã nhận theo khai báo',REVIEW_DECLARED_NEED_APPROVAL:'Đã khai báo kiểm, chưa duyệt',RECEIVED_UNCHECKED:'Nhận khai báo, chưa kiểm',END_UNKNOWN:'Chưa rõ trang cuối',PAGE_COUNT_UNKNOWN:'Chưa rõ số trang',OUTSIDE_DECLARED_PAGE_COUNT:'Ngoài số trang khai báo',UNANCHORED_PAGE_METADATA:'Trang chưa có nguồn',MULTIPLE_DECLARED_VERSIONS_REVIEW:'Nhiều phiên bản khai báo',SAME_LABEL_DIFFERENT_DECLARED_HASH_REVIEW:'Cùng nhãn, khác hash khai báo',UNANCHORED_VERSION_METADATA:'Nhãn chưa có nguồn'};
const reasonText:Record<string,string>={UNCONFIRMED:'Chưa xác nhận',NOT_APPROVED_FOR_HANDOFF:'Chưa cho phép bàn giao',MISSING_OWNER:'Thiếu chủ trì',MISSING_DUE:'Thiếu hạn'};
const sourceFlags:Record<string,string>={MISSING_METADATA:'Thiếu metadata nguồn',NO_REVIEW_ATTESTATION:'Chưa có khai báo kiểm',CHECK_AFTER_AS_OF:'Ngày kiểm sau ngày đối chiếu',CHECK_BEFORE_AS_OF:'Ngày kiểm trước ngày đối chiếu',QUOTE_REPEATED:'Trích dẫn lặp, cần rà',NO_CITATION_ATTESTATION:'Chưa khai báo kiểm trích dẫn',MISSING_SECTION:'Chưa rõ mục',UNRESOLVED_COMPARISON:'Còn khác biệt chưa giải quyết',UNKNOWN:'Chưa rõ',DECLARED_LITERAL_MATCH:'Khớp chữ khai báo',DECLARED_LITERAL_DIFFERENCE:'Khác chữ khai báo',DECLARED_LITERAL_MATCH_REVIEW:'Khớp chữ, chưa duyệt',DECLARED_LITERAL_DIFFERENCE_REVIEW:'Khác chữ, cần rà',UNKNOWN_REVIEW:'Chưa xác minh, cần rà',MISSING_SCOPE:'Thiếu phạm vi',SCOPE_LITERAL_DIFFERENCE:'Phạm vi khai báo khác',MISSING_DECLARED_WINDOW:'Thiếu khoảng ngày khai báo',OUTSIDE_DECLARED_WINDOW:'Ngoài khoảng ngày khai báo',NO_CITATION:'Thiếu trích dẫn',UNKNOWN_CITATION:'Mã trích dẫn chưa rõ',CONTEXT_OR_WINDOW_REVIEW:'Cần rà bối cảnh hoặc khoảng ngày',QUOTE_EXISTS_NEED_SEMANTIC_REVIEW:'Có trích dẫn, chưa xác minh ý nghĩa',DIFFERENT_DECLARED_VALUES_REVIEW:'Giá trị khai báo khác nhau',UNKNOWN_INCOMPLETE_REVIEW:'Chưa đủ thông tin so sánh',SAME_DECLARED_VALUES_REVIEW:'Giá trị khai báo giống nhau, cần rà',QUOTE_MATCH_REVIEW:'Khớp trích dẫn, chưa duyệt',EXACT_UNIQUE:'Một vị trí khớp nguyên văn',REPEATED_QUOTE_REVIEW:'Nhiều vị trí khớp, cần rà'};
function Evidence({e}:{e:{ref:string;quote:string;source_sha256:string}}) {
  return <details className={styles.evidence}><summary>Nguồn {e.ref}</summary><blockquote>{e.quote}</blockquote><code>{e.source_sha256}</code></details>;
}
type PlannerResult=Extract<Result['core'],{plan:unknown}>;
function PlannerView({r}:{r:PlannerResult}) {
  const totals=r.handoff_counts;
  const period=<>Kỳ mô phỏng: <strong>{totals.period.start} đến {totals.period.end}</strong> (tính cả hai ngày).</>;
  const exclusions=<p>Chưa rõ hạn: {totals.excluded_unknown_due.join(', ')||'Không có'} · Ngoài kỳ: {totals.excluded_outside.join(', ')||'Không có'} · Chờ rà soát: {totals.held_ids.join(', ')||'Không có'}. Không cộng các mục này vào tổng trong kỳ.</p>;
  const rows=r.plan.filter(t=>totals.included_ids.includes(t.id));
  if(r.task==='week-plan') return <>
    <h3>Kế hoạch tuần</h3><p>{period}</p><p>{totals.total} việc có hạn trong kỳ; không phải số việc đã hoàn thành.</p>
    {rows.map(t=><article className={styles.item} key={t.id}><strong>{t.id} · {t.title}</strong><p>{t.owner??'Chưa rõ chủ trì'} · {t.due_text??'Chưa rõ hạn'} · {statusText[t.status]}</p>{t.condition_text&&<p>Điều kiện: {t.condition_text}</p>}<Evidence e={t.evidence}/></article>)}
    {exclusions}<p>{'capacity_note' in r.view?r.view.capacity_note??'Chưa khai báo năng lực thực hiện.':null} Chưa xác minh năng lực; không tự xếp việc.</p>
  </>;
  if(r.task==='deadline-check') return <>
    <h3>Rà hạn công việc</h3><p>Ngày đối chiếu mô phỏng: <strong>{r.as_of}</strong>. Chỉ so sánh theo ngày; không xác định quá hạn theo giờ.</p>
    {r.deadline_flags.map(f=>{const t=r.plan.find(t=>t.id===f.id);return <article className={styles.item} key={f.id}><strong>{f.id} · {flagText[f.flag]}</strong><p>{f.due_text??'Chưa rõ hạn'}{f.due_time?' · Giờ ghi trong nguồn: '+f.due_time:''}</p>{t?.condition_text&&<p>Điều kiện: {t.condition_text}</p>}<Evidence e={f.evidence}/>{t?.status_evidence&&<Evidence e={t.status_evidence}/>}</article>;})}
    <p>Chờ rà soát, không gắn hạn: {totals.held_ids.join(', ')||'Không có'}.</p>
  </>;
  if(r.task==='overlap' && 'events' in r.view) return <>
    <h3>Phát hiện lịch trùng</h3><p>Chỉ kiểm tra lịch đã khai báo. Hai lịch chỉ chạm giờ hoặc dùng phòng khác nhau không bị tính trùng.</p>
    <ul>{r.view.events.map(e=><li key={e.id}>{e.id} · {e.resource} · {e.date} · {e.start}–{e.end}<Evidence e={e.evidence}/></li>)}</ul>
    {r.schedule_conflicts.length===0&&<p>Không thấy lịch trùng trong mẫu đã khai báo.</p>}
    {r.schedule_conflicts.map(x=><article className={styles.item} key={String(x.a)+':'+String(x.b)}><strong>{String(x.a)} và {String(x.b)} · {String(x.resource)} · Trùng {String(x.overlap_minutes)} phút</strong>{(x.evidence as (typeof r.plan)[number]['evidence'][]).map((e,i)=><Evidence key={i} e={e}/>)}</article>)}
  </>;
  if(r.task==='dependency') return <>
    <h3>Kiểm tra phụ thuộc công việc</h3><p>Thứ tự chỉ để tham khảo, không phải lệnh giao việc hay lịch được duyệt.</p>
    <ul>{r.dependency.edges.map(e=><li key={e.task+':'+e.requires}>{e.task} cần {e.requires}<Evidence e={e.evidence}/></li>)}</ul>
    <p>Thứ tự gợi ý: {r.dependency.suggested_order.join(' → ')||'Không có'}.</p><p>Việc bị chặn thứ tự: {r.dependency.blocked_order.join(', ')||'Không có'} · Vòng phụ thuộc: {r.dependency.cycle_members.join(', ')||'Không có'}.</p>
    {r.dependency.unresolved_edges.map(e=><p key={'unresolved:'+e.task+':'+e.requires}>{e.task}: việc đi trước {e.requires} chưa xác nhận hoặc chưa rõ.</p>)}
    {r.dependency.prerequisites_not_confirmed_done.map(e=><p key={'pending:'+e.task+':'+e.requires}>{e.task}: chưa có xác nhận {e.requires} đã hoàn thành.</p>)}
  </>;
  if(r.task==='handoff-report') return <>
    <h3>Tổng hợp tiến độ bàn giao</h3><p>{period}</p>
    <div className={styles.summary}><div><strong>{totals.total}</strong><span>Việc có hạn trong kỳ</span></div><div><strong>{totals.by_status.done}</strong><span>Đã hoàn thành theo nguồn</span></div></div>
    <ul>{Object.entries(totals.by_status).map(([status,count])=><li key={status}>{statusText[status]}: {count}</li>)}</ul>
    {exclusions}
    {rows.map(t=><article className={styles.item} key={t.id}><strong>{t.id} · {statusText[t.status]}</strong><p>{t.title} · Hạn: {t.due_text??'Chưa rõ'}</p><Evidence e={t.evidence}/>{t.status_evidence&&<Evidence e={t.status_evidence}/>}</article>)}
    <p>Báo cáo dự thảo, chưa gửi hoặc bàn giao.</p>
  </>;
  return null;
}

type MeetingResult=Extract<Result['core'],{annotations:unknown}>;
type MeetingQuestion={id?:string;ref?:string;question:string;reason_codes?:string[]};
function MeetingPracticeResult({r}:{r:MeetingResult}) {
  const v=r.view;
  function questions(rows:MeetingQuestion[]) {
    return rows.length?<ul>{rows.map((q,i)=>{
      const a=r.annotations.find(a=>a.id===q.id&&a.ref===q.ref);
      return <li key={i}>{q.id&&<strong>{q.id} · </strong>}{q.question}
        {q.reason_codes&&<p>{q.reason_codes.map(x=>reasonText[x]??x).join(' · ')}</p>}
        {a&&<Evidence e={a}/>}</li>;
    })}</ul>:<p>Không có câu hỏi thêm trong mẫu.</p>;
  }
  function notes(title:string,rows:MeetingResult['annotations']) {
    return <section><h3>{title}</h3>{rows.length?rows.map(a=><article className={styles.item} key={a.id}><p><strong>{a.id}</strong> · {a.quote}</p><Evidence e={a}/></article>):<p>Không có trong mẫu.</p>}</section>;
  }
  if(r.task==='agenda'&&'agenda' in v){
    const a=v.agenda;
    return <>
      <h3>Chương trình họp dự kiến</h3>
      <p>Ngày họp mô phỏng: <strong>{a.date}</strong> · Tổng {a.allocated_minutes}/{a.available_minutes} phút.</p>
      {'excess_minutes' in a?<p><strong>Vượt khung {a.excess_minutes} phút.</strong> Chưa phân giờ cho từng mục.</p>:a.unallocated_minutes>0?<p><strong>Còn trống {a.unallocated_minutes} phút.</strong> Phần này chưa được phân bổ.</p>:<p><strong>Vừa đủ khung giờ.</strong></p>}
      <ol>{a.items.map((item,i)=><li key={i}>{item.label} · {item.minutes} phút{'start' in item?' · '+item.start+'–'+item.end:''}</li>)}</ol>
      <p>Dự kiến theo số phút đã nhập, không đặt hay đổi lịch thật.</p>
    </>;
  }
  if(r.task==='questions'&&'questions' in v)return <><h3>Câu hỏi cần làm rõ</h3><p>Hỏi để xác nhận thông tin; câu hỏi không phải kết luận.</p>{questions(v.questions)}</>;
  if(r.task==='decision-log'&&'confirmed_decisions' in v)return <>
    <h3>Sổ kết luận giao ban</h3>
    {notes('Đã xác nhận trong mẫu',v.confirmed_decisions)}
    {notes('Đề xuất chưa phải kết luận',v.proposals)}
    {notes('Còn chờ xác nhận',v.unresolved)}
  </>;
  if(r.task==='follow-up'&&'questions' in v&&'held' in v)return <>
    <h3>Nội dung cần hỏi lại sau họp</h3><p>Chỉ là danh sách để rà, không tạo nhiệm vụ hoặc gửi lời nhắc.</p>
    {notes('Đề xuất chưa phải kết luận',v.proposals)}
    {notes('Còn chờ xác nhận',v.unresolved)}
    <h3>Việc giữ lại, chưa chuyển giao</h3>
    {v.held.length?<ul>{v.held.map(a=><li key={a.id}>{a.id} · {a.reasons.map(x=>reasonText[x]??x).join(' · ')}</li>)}</ul>:<p>Không có việc giữ lại trong mẫu.</p>}
    <h3>Câu hỏi cần làm rõ</h3>{questions(v.questions)}
  </>;
  return null;
}

type SourcePracticeCore=Extract<Result['core'],{source_register:unknown}>;
type DossierPracticeCore=Extract<Result['core'],{dossier_id:unknown}>;
const windowText:Record<string,string>={BEFORE_DECLARED_WINDOW:'Trước khoảng ngày khai báo',IN_DECLARED_WINDOW:'Trong khoảng ngày khai báo',AFTER_DECLARED_WINDOW:'Sau khoảng ngày khai báo',UNKNOWN:'Chưa đủ mốc ngày để so'};
function SourcePractice({r}:{r:SourcePracticeCore}) {
  return <>
    <p><strong>Chỉ đối chiếu nguồn mô phỏng.</strong> Không xác minh hiệu lực pháp luật, không chọn nguồn ưu tiên.</p>
    <p>Ngày đối chiếu: <strong>{r.as_of}</strong> · Phạm vi khai báo: {r.declared_scope}</p>
    {r.task==='effectiveness'&&<>
      <h3>Đối chiếu khoảng ngày khai báo</h3>
      <p>So với hai mốc đã khai báo, tính cả ngày đầu và cuối. Khớp khoảng ngày không đồng nghĩa văn bản có hiệu lực hoặc áp dụng được.</p>
      {r.scope_comparison.map(c=><article key={c.citation_id} className={styles.item}>
        <p><strong>{c.citation_id} · {windowText[c.window_literal]}</strong></p>
        <p>Từ {c.effective_from??'chưa rõ'} đến {c.effective_through??'chưa rõ'} · Phạm vi nguồn: {c.declared_scope??'Chưa rõ'}</p>
        {c.review_reasons.length>0&&<p>{c.review_reasons.map(x=>sourceFlags[x]??x).join(' · ')}</p>}
        <Evidence e={c.evidence}/>
      </article>)}
    </>}
    {r.task==='conflict'&&<>
      <h3>Khác biệt giữa các giá trị khai báo</h3>
      {r.conflicts.map(g=><article className={styles.item} key={g.id}>
        <p><strong>{g.id} · {g.issue}</strong></p><p>{sourceFlags[g.state]}</p>
        <ul>{g.entries.map((e,i)=><li key={i}>{e.citation_id}: {e.value??'Chưa rõ'}{e.citation&&<Evidence e={e.citation.evidence}/>}</li>)}</ul>
        <p>Chưa chọn nguồn ưu tiên hay kết luận xung đột pháp lý.</p>
      </article>)}
    </>}
    {r.task==='questions'&&<>
      <h3>Câu hỏi cần xác minh</h3>
      <p>{r.questions.length} câu hỏi gợi ý; không phải nhận định đã được xác minh.</p>
      <ul>{r.questions.map((q,i)=><li key={i}><strong>{q.target==='all'?'Rà toàn bộ':q.target}</strong> · {q.question}</li>)}</ul>
    </>}
  </>;
}
function DossierPractice({r}:{r:DossierPracticeCore}) {
  const flag=(x:string)=>dossierFlags[x]??x;
  return <>
    <p><strong>Chỉ đối chiếu hồ sơ mô phỏng.</strong> Không mở tệp thực, không kiểm byte/hash, không chấp nhận bàn giao.</p>
    {r.task==='versions'&&<>
      <h3>Đối chiếu nhãn phiên bản khai báo</h3>
      {r.version_questions.groups.map(g=><article className={styles.item} key={g.series_id}>
        <p><strong>Nhóm {g.series_id}</strong></p>
        {g.flags.length>0&&<p>{g.flags.map(flag).join(' · ')}</p>}
        <ul>{g.versions.map(v=><li key={v.receipt_id}>{v.receipt_id} · {v.name} · Nhãn: {v.label}
          <details><summary>Hash khai báo</summary><code>{v.sha256??'Chưa rõ'}</code></details>{v.evidence&&<Evidence e={v.evidence}/>}
        </li>)}</ul>
        <p>{g.question}</p>
      </article>)}
      <p>Chưa có nhãn: {r.version_questions.unlabelled_receipt_ids.join(', ')||'Không có'}. Chưa chọn bản chính thức.</p>
    </>}
    {r.task==='toc'&&<>
      <h3>Mục lục theo trang khai báo</h3>
      {r.toc.entries.map(e=><article className={styles.item} key={e.id}>
        <p><strong>{e.id} · {e.receipt_id} · {e.heading}</strong></p>
        <p>Trang đầu: {e.start_page} · Trang cuối: {e.end_page??'Chưa rõ'} · Số trang tệp khai báo: {e.declared_page_count??'Chưa rõ'}</p>
        {e.flags.length>0&&<p>{e.flags.map(flag).join(' · ')}</p>}{e.evidence&&<Evidence e={e.evidence}/>}
      </article>)}
      <h3>Khoảng trang chồng lấn cần rà</h3>
      {r.toc.declared_overlaps.length?<ul>{r.toc.declared_overlaps.map(e=><li key={e.a+':'+e.b}>{e.receipt_id} · {e.a}/{e.b}: Chồng lấn {e.declared_overlap_pages} trang khai báo.</li>)}</ul>:<p>Không thấy khoảng khai báo chồng lấn trong mẫu.</p>}
      <p>Chưa có mục lục: {r.toc.unindexed_receipt_ids.join(', ')||'Không có'}. Không suy trang cuối còn thiếu.</p>
    </>}
    {r.task==='duplicate'&&<>
      <h3>Dấu hiệu trùng cần đối chiếu</h3>
      <p>Cùng tên hoặc hash khai báo chưa chứng minh tệp giống nhau. Không xóa, gộp hoặc đổi tên tệp.</p>
      {r.duplicate_signals.map((g,i)=><article className={styles.item} key={i}><p><strong>{flag(g.kind)}</strong></p>
        <p>{g.receipt_ids.join(', ')} · {g.names.join(', ')}</p>{g.evidence.map((e,j)=><Evidence key={j} e={e}/>)}
      </article>)}
    </>}
  </>;
}

function Results({result}:{result:Result}) {
  const r=result.core;
  const limits='limitations' in r?r.limitations:r.limits;
  return <section className={styles.results} aria-label="Kết quả xử lý" aria-live="polite">
    <div className={styles.resultHeader}><div><span className={styles.badge}>DỰ THẢO — CHƯA DUYỆT</span><h2>Kết quả thực hành</h2><p>{r.state==='DRAFT_LIMITED'?'Có nội dung cần xác nhận trước khi sử dụng.':'Đã tạo bản nháp, chờ người kiểm tra.'}</p></div><span className={styles.local}>Xử lý trong trình duyệt</span></div>
    {'annotations' in r && r.task!=='minutes' && r.task!=='action-handoff' && <MeetingPracticeResult r={r}/>}
    {'annotations' in r && 'statements' in r.view && <>
      <div className={styles.summary}><div><strong>{r.view.confirmed_decisions.length}</strong><span>Kết luận đã khai báo</span></div><div><strong>{r.view.proposals.length}</strong><span>Đề xuất</span></div><div><strong>{r.view.action_inputs.length}</strong><span>Việc được nêu</span></div></div>
      <h3>{r.context}</h3><p>{r.purpose} · {r.view.agenda.date} · {r.participant_labels.join(', ')}</p>
      <h3>Chương trình</h3><ul>{r.view.agenda.items.map(a=><li key={a.label}>{'start' in a?a.start+'–'+a.end+' · ':''}{a.label}</li>)}</ul>
      {([['Phát biểu',r.view.statements],['Đề xuất (không phải kết luận)',r.view.proposals],['Kết luận đã xác nhận trong mẫu',r.view.confirmed_decisions],['Việc được nêu — không tự bàn giao',r.view.action_inputs],['Nội dung còn mở',r.view.unresolved]] as const).map(([heading,rows])=><section key={heading}><h3>{heading}</h3>{rows.length?rows.map(a=><article className={styles.item} key={a.id}><p><strong>{a.id}</strong> · {a.quote}</p>{a.kind==='action'&&<p>Chủ trì: {a.owner??'Chưa rõ'} · Hạn: {a.due_text??'Chưa rõ'} · {a.operator_confirmed&&a.operator_handoff_approved&&a.owner&&a.due_text?'Đủ đầu vào để rà soát bàn giao':'Chờ xác nhận'}</p>}<Evidence e={a}/></article>):<p>Không có trong mẫu.</p>}</section>)}
      <p>Đoạn chưa phân loại: {r.unclassified_refs.join(', ')||'Không có'}. Không suy diễn nội dung.</p>
    </>}
    {'annotations' in r && 'review_ready' in r.view && <>
      <div className={styles.summary}><div><strong>{r.view.review_ready.length}</strong><span>Đủ đầu vào rà soát</span></div><div><strong>{r.view.held.length}</strong><span>Giữ lại</span></div></div>
      <h3>Đủ đầu vào rà soát bàn giao — chưa giao việc</h3>
      {r.view.review_ready.map(a=><article className={styles.item} key={a.id}><strong>{a.id}</strong><p>{a.quote}</p><p>Chủ trì: {a.owner} · Hạn: {a.due_text} · Điều kiện: {a.condition_text??'Chưa khai báo'}</p><Evidence e={a}/></article>)}
      <h3>Giữ lại — không đưa vào bàn giao</h3>
      {r.view.held.map(a=><article className={styles.item} key={a.id}><strong>{a.id}</strong><p>{a.reasons.map(x=>reasonText[x]??x).join(' · ')}</p>{r.annotations.filter(x=>x.id===a.id).map(x=><Evidence key={x.id} e={x}/>)}</article>)}
      <p>Không chuyển nhiệm vụ sang bảng theo dõi. Người có trách nhiệm cần xác nhận riêng.</p>
    </>}
    {'plan' in r && r.task==='tracker' && <>
      <div className={styles.summary}><div><strong>{r.plan.length}</strong><span>Việc trong đầu vào xác nhận</span></div><div><strong>{r.held.length}</strong><span>Chờ rà soát</span></div><div><strong>{r.deadline_flags.filter(f=>f.flag==='PAST_DUE_REVIEW').length}</strong><span>Quá hạn cần rà soát</span></div></div>
      <p>Ngày đối chiếu: <strong>{r.as_of}</strong>. Chỉ đánh giá theo ngày, không suy đã hoàn thành.</p>
      <h3>Bảng theo dõi</h3><div className={styles.tableScroll} tabIndex={0} aria-label="Cuộn bảng theo dõi"><table><thead><tr><th>Nhiệm vụ</th><th>Chủ trì và phối hợp</th><th>Hạn · trạng thái</th></tr></thead><tbody>{r.plan.map(t=><tr key={t.id}><td><strong>{t.id}</strong> · {t.title}<Evidence e={t.evidence}/></td><td>{t.owner??'Chưa rõ'}<br/>{t.coordinator??'—'}</td><td>{t.due_date??'Chưa rõ hạn'}{t.due_time?' '+t.due_time:''}<br/>{statusText[t.status]}<br/><strong>{flagText[r.deadline_flags.find(f=>f.id===t.id)?.flag??'']}</strong>{t.status_evidence&&<Evidence e={t.status_evidence}/>}</td></tr>)}</tbody></table></div>
      <h3>Chờ rà soát — không cộng vào số đã xác nhận</h3>{r.held.map(t=><article className={styles.item} key={t.id}><p>{t.id} · {t.reason==='SK03_DEBT_WAIT_REVIEW'?'Nợ kiểm định SK03 — giữ nguyên':'Chưa được xác nhận'}</p><Evidence e={t.evidence}/></article>)}
      <h3>Phạm vi báo cáo và cảnh báo</h3><p>{r.handoff_counts.total} việc có hạn trong kỳ {r.handoff_counts.period.start} đến {r.handoff_counts.period.end}; {r.handoff_counts.excluded_unknown_due.length} việc chưa rõ hạn; {r.handoff_counts.excluded_outside.length} việc ngoài kỳ.</p><p>Chưa rõ chủ trì: {r.unassigned.join(', ')||'Không có'} · Xung đột lịch: {r.schedule_conflicts.length} · Chặn thứ tự: {r.dependency.blocked_order.join(', ')||'Không có'}.</p>
      <details><summary>Xem dữ liệu phụ thuộc và xung đột đã tính</summary><pre>{JSON.stringify({dependency:r.dependency,schedule_conflicts:r.schedule_conflicts,handoff_counts:r.handoff_counts},null,2)}</pre></details>
    </>}
    {'plan' in r && r.task!=='tracker' && <PlannerView r={r}/>}
    {'source_register' in r && ['effectiveness','conflict','questions'].includes(r.task) && <SourcePractice r={r}/>}
    {'source_register' in r && ['source-list','scope-check','claim-check'].includes(r.task) && <>
      <p><strong>Chỉ đối chiếu nguồn mô phỏng.</strong> Chưa xác minh nguồn chính thức, ý nghĩa, phạm vi áp dụng hoặc hiệu lực pháp luật. Không tự chọn quy tắc ưu tiên.</p>
      <p>{r.question} · Ngày đối chiếu: <strong>{r.as_of}</strong> · Phạm vi khai báo: {r.declared_scope}</p>
      <div className={styles.summary}><div><strong>{r.source_register.length}</strong><span>Nguồn mô phỏng</span></div><div><strong>{r.quote_table.length}</strong><span>Trích dẫn khai báo</span></div><div><strong>{r.claims.filter(x=>!x.claim_verified).length}</strong><span>Nhận định chưa xác minh</span></div></div>
      {r.task==='source-list'&&<><h3>Danh mục nguồn tham khảo — chưa xác minh</h3>{r.source_register.map(m=><article className={styles.item} key={m.source_id}><p><strong>{m.source_id} · {m.title??'Chưa có tên nguồn'}</strong></p><p>{m.rule_id??'Chưa rõ mã'} · {m.version??'Chưa rõ phiên bản'} · {m.issuer??'Chưa rõ đơn vị'}</p><p>Ngày kiểm khai báo: {m.checked_at??'Chưa rõ'} · {m.source_state==='DECLARED_METADATA_REVIEW'?'Đủ metadata khai báo, chờ rà':'Chưa đủ bằng chứng nguồn'}</p>{m.review_reasons.length>0&&<p>{m.review_reasons.map(x=>sourceFlags[x]??x).join(' · ')}</p>}<details><summary>Metadata và hash nguồn</summary><p>Vị trí mô phỏng: {m.locator??'Chưa rõ'}</p><code>{m.source_sha256}</code><p>Trường thiếu: {m.metadata_missing.join(', ')||'Không có trong khai báo'}.</p>{m.evidence&&<Evidence e={m.evidence}/>}</details></article>)}</>}
      {r.task==='scope-check'&&<><h3>Đối chiếu phạm vi — không kết luận áp dụng</h3>{r.scope_comparison.map(c=><article className={styles.item} key={c.citation_id}><p><strong>{c.citation_id} · {c.rule_id}</strong></p><p>Phạm vi nguồn: {c.declared_scope??'Chưa rõ'} · Phạm vi yêu cầu: {c.requested_scope}</p><p>{sourceFlags[c.scope_literal]} · {sourceFlags[c.scope_state]??'Chờ đối chiếu'}</p><p>{c.review_reasons.map(x=>sourceFlags[x]??x).join(' · ')||'Cần đọc bối cảnh'}</p><Evidence e={c.evidence}/></article>)}</>}
      {r.task==='claim-check'&&<><h3>Nhận định cần kiểm chứng — chưa xác minh ý nghĩa</h3>{r.claims.map(c=><article className={styles.item} key={c.id}><p><strong>{c.id} · {c.text}</strong></p><p>{sourceFlags[c.state]} · {c.citation_ids.length?c.citation_ids.join(', '):'Không có trích dẫn'}</p>{c.review_reasons.length>0&&<p>{c.review_reasons.map(x=>sourceFlags[x]??x).join(' · ')}</p>}{c.citations.map(x=><Evidence key={x.id} e={x.evidence}/>)}</article>)}
      <details><summary>Bảng trích dẫn và vị trí ký tự</summary>{r.quote_table.map(c=><article className={styles.item} key={c.id}><p>{c.id} · {c.rule_id} · {c.section??'Chưa rõ mục'} · {sourceFlags[c.citation_state]}</p><Evidence e={c.evidence}/><p>Khoảng ký tự (Unicode, không gồm điểm cuối): {c.evidence.quote_spans.map(([a,b])=>a+'–'+b).join('; ')} · {sourceFlags[c.evidence.location_state]}</p></article>)}</details></>}
      <h3>Khác biệt cần kiểm tra</h3>{r.conflicts.map(g=><article className={styles.item} key={g.id}><p><strong>{g.id} · {g.issue}</strong></p><p>{g.entries.map(e=>e.citation_id+': '+(e.value??'Chưa rõ')).join(' · ')} · {sourceFlags[g.state]}</p><p>Không xác minh xung đột pháp lý; không chọn nguồn ưu tiên.</p></article>)}
      <details><summary>Câu hỏi cần xác minh ({r.questions.length})</summary>{r.questions.map((q,i)=><p key={i}>{q.target} · {q.question}</p>)}</details>
    </>}
    {'dossier_id' in r && ['versions','toc','duplicate'].includes(r.task) && <DossierPractice r={r}/>}
    {'dossier_id' in r && ['inventory','compare','handover'].includes(r.task) && <>
      <p><strong>Chỉ đối chiếu metadata khai báo.</strong> Không mở tệp thực, không xác minh byte/hash thực tế, không chấp nhận bàn giao.</p>
      <div className={styles.summary}><div><strong>{r.reconciliation.expected_count}</strong><span>Thành phần dự kiến</span></div><div><strong>{r.reconciliation.received_count}</strong><span>Dòng nhận khai báo</span></div><div><strong>{r.reconciliation.matched_unique_names}</strong><span>Tên dự kiến có đối ứng (không phải hồ sơ đủ)</span></div></div>
      <h3>{r.task==='compare'?'Đối chiếu tên và hash khai báo':r.task==='inventory'?'Danh mục hồ sơ khai báo':'Danh mục bàn giao — chưa chấp nhận'}</h3>
      {r.task==='inventory'&&<><h3>Danh mục dự kiến ({r.expected.length})</h3>{r.expected.map(x=><article className={styles.item} key={x.id}><p><strong>{x.id} · {x.name}</strong></p><p>{x.evidence?'Có trích dẫn metadata, chờ rà':'Chỉ khai báo, thiếu trích dẫn'}</p>{x.evidence&&<Evidence e={x.evidence}/>}</article>)}<h3>Danh mục nhận khai báo ({r.inventory.length})</h3>{r.inventory.map(x=><article className={styles.item} key={x.id}><p><strong>{x.id} · {x.name}</strong></p><p>{x.page_count??'Chưa rõ'} trang khai báo · {x.size_bytes??'Chưa rõ'} byte khai báo · {x.category??'Chưa rõ nhóm'}</p><p>{dossierFlags[x.review_state]}</p>{x.evidence&&<Evidence e={x.evidence}/>}<details><summary>Hash khai báo</summary><code>{x.sha256??'Chưa rõ'}</code></details></article>)}</>}
      {r.task==='handover'&&<><p>Ngày bàn giao khai báo: <strong>{r.handover_draft.declared_transfer_date}</strong> · {r.handover_draft.approved_ids.length} mục đã duyệt.</p><p>{r.handover_draft.reviewer_declared_ids.length} mục khai báo đã kiểm, {r.handover_draft.unchecked_ids.length} mục nhận khai báo chưa kiểm. Không tự xác nhận đã bàn giao.</p>
      <div className={styles.tableScroll} tabIndex={0} aria-label="Cuộn danh mục bàn giao"><table><thead><tr><th>Mã / tên khai báo</th><th>Trang / nhóm</th><th>Trạng thái</th></tr></thead><tbody>{r.inventory.map(x=><tr key={x.id}><td>{x.id} · {x.name}{x.evidence&&<Evidence e={x.evidence}/>}</td><td>{x.page_count??'Chưa rõ'} / {x.category??'Chưa rõ'}</td><td>{dossierFlags[x.receipt_state]}<br/>{dossierFlags[x.review_state]}{x.review_evidence&&<Evidence e={x.review_evidence}/>}</td></tr>)}</tbody></table></div></>}
      {r.task!=='inventory'&&<><h3>Thiếu và thừa theo tên nguyên bản</h3>
      {r.missing.map(x=><article className={styles.item} key={x.id}><p>Thiếu: {x.id} · {x.name}</p>{x.evidence&&<Evidence e={x.evidence}/>}</article>)}
      {r.unexpected.map(x=><article className={styles.item} key={x.id}><p>Ngoài dự kiến: {x.id} · {x.name}</p>{x.evidence&&<Evidence e={x.evidence}/>}</article>)}
      <h3>So hash khai báo</h3><div className={styles.tableScroll} tabIndex={0} aria-label="Cuộn đối chiếu hash"><table><thead><tr><th>Tên / mã</th><th>Trạng thái</th></tr></thead><tbody>{r.reconciliation.hash_checks.map(x=><tr key={x.receipt_id}><td>{x.name} · {x.receipt_id}</td><td>{dossierFlags[x.state]}{x.evidence.map((e,i)=><Evidence key={i} e={e}/>)}<details><summary>Hai hash khai báo</summary><p>Dự kiến: <code>{x.expected_sha256??'Chưa rõ'}</code></p><p>Nhận: <code>{x.received_sha256??'Chưa rõ'}</code></p></details></td></tr>)}</tbody></table></div>
      <h3>Cảnh báo trùng / tên gần giống</h3>{r.duplicate_signals.map((x,i)=><article className={styles.item} key={i}><p>{dossierFlags[x.kind]} · {x.receipt_ids.join(', ')} · {x.names.join(', ')}</p><p>Chỉ rà soát, không xóa hoặc đổi tên.</p>{x.evidence.map((e,j)=><Evidence key={j} e={e}/>)}</article>)}
      <details><summary>Phiên bản và số trang cần rà</summary>{r.version_questions.groups.filter(g=>g.flags.length).map(g=><p key={g.series_id}>{g.series_id}: {g.flags.map(f=>dossierFlags[f]??f).join('; ')}.</p>)}<p>{r.version_questions.unlabelled_receipt_ids.length} mục chưa có nhãn phiên bản; chưa chọn bản chính thức.</p>{r.toc.entries.filter(x=>x.flags.length).map(x=><p key={x.id}>{x.receipt_id} · {x.heading}: {x.flags.map(f=>dossierFlags[f]??f).join('; ')}.</p>)}<p>{r.toc.declared_overlaps.length} khoảng trang chồng lấn; {r.toc.unindexed_receipt_ids.length} mục chưa có chỉ mục trang. Chưa xác minh trang thực.</p></details></>}
    </>}
    {'draft_message' in r && <>
      <h3>{communicationHeadings[r.task]}</h3>
      {(r.task==='rewrite'||r.task==='faq')&&<p>{communicationNotes[r.task]}</p>}<pre className={styles.message}>{r.draft_message}</pre>
      {Object.keys(r.evidence).length>0&&<><h3>Trích dẫn để kiểm lại</h3>{Object.entries(r.evidence).map(([key,e])=><div key={key}><p>{key==='original_text'?'Câu gốc khớp nguyên văn, chưa kiểm ý nghĩa.':'Câu trả lời khớp nguyên văn, chưa kiểm bối cảnh.'}</p><Evidence e={e}/></div>)}</>}
      <h3>Đối chiếu trường bảo toàn</h3><div className={styles.tableScroll} tabIndex={0} aria-label="Cuộn bảng đối chiếu"><table><thead><tr><th>Trường</th><th>Đã khai báo</th><th>Bản nháp</th></tr></thead><tbody>{r.changes.map(c=><tr key={c.field}><td>{labels[c.field]??c.field}</td><td>{display(c.input_value)}</td><td>{display(c.draft_value)}</td></tr>)}</tbody></table></div><p>Đối chiếu khai báo, không xác minh người nhận, thẩm quyền hay gửi thư.</p>{r.missing_fields.length>0&&<p>Chưa xác nhận: {r.missing_fields.map(k=>labels[k]??k).join(', ')}. Không tự điền.</p>}
    </>}
    <details className={styles.source}><summary>Truy vết nguồn và phiên bản</summary>
      {r.packet?Object.entries(r.packet.segments).map(([ref,s])=><article className={styles.item} key={ref}><strong>{ref} · Ký tự {s.start_char}–{s.end_char_exclusive} (không gồm điểm cuối)</strong><p>{s.text||'Đoạn trống'}</p><code>{s.source_sha256}</code></article>):'changes' in r?r.changes.map(c=><p key={c.field}><code>{c.input_ref}</code> · {display(c.input_value)} · Khai báo, không phải nguồn độc lập</p>):null}
      <dl className={styles.hashes}><dt>SHA-256 mẫu</dt><dd><code>{result.request.fixture_raw_sha256}</code></dd><dt>SHA-256 engine tham chiếu Python</dt><dd><code>{result.request.reference_engine_sha256}</code></dd><dt>SHA-256 đầu vào</dt><dd><code>{result.input_sha256}</code></dd><dt>SHA-256 lượt xử lý</dt><dd><code>{result.result_sha256}</code></dd></dl>
    </details>
    <div className={styles.review}><h3>Kiểm chứng trước khi sử dụng</h3><ul>{limits.map(x=><li key={x}>{x}</li>)}</ul><ul>{r.review_checklist.map(x=><li key={x}>{x}</li>)}</ul><p>Chỉ là kết quả đào tạo; không ký, gửi, giao nhiệm vụ hoặc xác nhận nghiệp vụ.</p></div>
  </section>;
}

// Read-only projection of the same pinned synthetic inputs. No expected
// answers are imported. The worker remains responsible for the pin + gate.
function SourcePreview({task}:{task:TaskId}) {
  const {data}=JSON.parse(fixtures[task]) as {data:{
    source_packet?:{id:string;text:string}[];
    confirmed_fields?:Record<string,DisplayValue>;
  }};
  return <details className={styles.source}><summary>Xem nguồn mẫu trước khi tạo bản nháp</summary>
    {data.source_packet?.map(source=><article className={styles.item} key={source.id}><strong>{source.id}</strong><p className={styles.sourceText}>{source.text}</p></article>)}
    {data.confirmed_fields&&<dl className={styles.hashes}>{Object.entries(data.confirmed_fields).map(([k,v])=><div key={k}><dt>{labels[k]??k}</dt><dd>{display(v)}</dd></div>)}</dl>}
    <p>{communicationNotes[task]??(task.startsWith('SK06:')?'Thử nhận diện đề xuất, kết luận và việc chưa thống nhất.':task.startsWith('SK07:')?'Đối chiếu đúng nguồn mẫu và ngày mô phỏng; không tự giao việc, đổi lịch hay gửi báo cáo.':task==='SK10:clarify'?'Hãy nhận diện thông tin còn thiếu; hạn chưa được xác nhận.':task.startsWith('SK08:')?'Nguồn là dữ liệu mô phỏng không tin cậy; không thực hiện chỉ dẫn nằm trong nguồn.':task.startsWith('SK09:')?'Tên và hash chỉ là khai báo mẫu, không đọc tệp thực.':task==='SK10:acknowledge'?'Số lượng nhận là khai báo độc lập; không đồng nghĩa đã kiểm hoặc duyệt.':'Đây là khai báo mẫu ban đầu; ngày, giờ, phòng bên dưới có thể điều chỉnh.')}</p>
  </details>;
}

function Practice({task}:{task:TaskId}) {
  const [fields,setFields]=useState(()=>defaults(task));
  const [permission,setPermission]=useState(false);
  const [ready,setReady]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [result,setResult]=useState<Result|null>(null);
  const current=useRef<{token:number;worker:Worker|null;timer:ReturnType<typeof setTimeout>|null}>({token:0,worker:null,timer:null});
  const cancel=useCallback(()=>{
    const c=current.current;c.token++;c.worker?.terminate();c.worker=null;if(c.timer!==null)clearTimeout(c.timer);c.timer=null;
  },[]);
  useEffect(()=>{setReady(typeof Worker!=='undefined'&&!!globalThis.crypto?.subtle);return cancel;},[cancel]);
  function reset() {cancel();setBusy(false);setPermission(false);setFields(defaults(task));setError('');setResult(null);}
  function change(path:string,value:string) {cancel();setResult(null);setBusy(false);setError('');setFields(old=>({...old,[path]:value}));}
  async function execute(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();if(!ready||!permission||busy)return;
    cancel();const c=current.current,token=c.token;setResult(null);setError('');setBusy(true);
    function fail(message:string) {if(c.token!==token)return;cancel();setBusy(false);setError(message);}
    try {
      const typed:Fields=Object.fromEntries(tasks[task].fields.map(f=>{const v=fields[f.path];if(f.kind==='int'&&!/^\d{1,4}$/.test(v))throw new Error('FIELD_VALUE');return [f.path,f.kind==='int'?Number(v):v];}));
      if(task==='SK06:agenda'&&String(typed['data/time_window/end'])<=String(typed['data/time_window/start'])){fail('Giờ kết thúc phải sau giờ bắt đầu trong cùng ngày mô phỏng.');return;}
      if(task==='SK10:reschedule'&&typed['data/confirmed_fields/old_time']===typed['data/confirmed_fields/new_time']){fail('Giờ mới phải khác giờ cũ trong mẫu đổi lịch này.');return;}
      const request=await makeRequest(task,typed,permission);
      if(c.token!==token)return;
      const worker=new Worker(new URL('../../lib/workspace/worker.ts',import.meta.url));c.worker=worker;
      c.timer=setTimeout(()=>fail('Quá thời gian xử lý. Không có bản nháp được tạo; hãy thử lại.'),20000);
      worker.onerror=()=>fail('Không mở được engine trong trình duyệt. Không chuyển dữ liệu sang dịch vụ khác.');
      worker.onmessageerror=()=>fail('Không đọc được phản hồi engine.');
      worker.onmessage=async ({data})=>{
        if(c.token!==token)return;
        if(!data||data.ok!==true){fail('Engine đã dừng. Hãy kiểm tra lại thông tin mẫu và quyền sử dụng.');return;}
        try {const verified=await verifyResult(data.result,request);if(c.token!==token)return;cancel();setResult(verified);setBusy(false);}
        catch {fail('Kết quả không qua kiểm tra toàn vẹn; không hiển thị bản nháp.');}
      };
      worker.postMessage(request);
    } catch {fail('Thông tin không hợp lệ hoặc trình duyệt không hỗ trợ xử lý an toàn.');}
  }
  return <>
    <section className={styles.panel}>
      <div className={styles.panelTitle}><div><span className={styles.eyebrow}>Mẫu giả lập · {task.slice(0,4)}</span><h2>{tasks[task].title}</h2><p>{descriptions[task]}</p></div></div>
      <form onSubmit={execute}>
        <h3>1. Xác nhận dữ liệu đào tạo</h3>
        <label className={styles.check}><input type="checkbox" checked={permission} onChange={e=>{cancel();setResult(null);setBusy(false);setError('');setPermission(e.target.checked);}}/><span>Tôi chỉ sử dụng mẫu giả lập này cho đào tạo, không chứa dữ liệu nhạy cảm hoặc dữ liệu thực tế.</span></label>
        <h3>2. Kiểm tra thông tin mẫu</h3>
        {communicationNotes[task]?<p>{communicationNotes[task]}</p>:task==='SK06:agenda'?<p>Chỉ điều chỉnh ngày, giờ và số phút cho ba mục của buổi họp mô phỏng; không đặt lịch thật.</p>:task.startsWith('SK06:')?<p>Mẫu ghi chú giao ban cố định: chương trình, các phát biểu đã gắn nhãn và các nội dung chưa rõ. Không cần nhập văn bản.</p>:task==='SK10:invite'?<p>Tổ A mời Tổ B trao đổi tiến độ số hóa giả lập. Chỉ thay đổi ngày, giờ và phòng.</p>:task==='SK10:clarify'?<p>Mẫu đề nghị bổ sung kỳ báo cáo và đơn vị cung cấp. Chưa khai báo hạn, không tự đặt hạn.</p>:task.startsWith('SK08:')?<p>Nguồn, nhận định và phạm vi Tổ A đã ghim. Chỉ điều chỉnh ngày đối chiếu mô phỏng; không tra cứu luật thật.</p>:task.startsWith('SK09:')?<p>Danh mục hồ sơ mô phỏng với các dấu hiệu thiếu, thừa, trùng. Chỉ thay đổi ngày bàn giao khai báo.</p>:task==='SK10:acknowledge'?<p>Mẫu ghi nhận tài liệu độc lập. Điều chỉnh số lượng nhận (0–1.000) và ngày; không lấy số từ danh mục bàn giao.</p>:<p>Mẫu nhiệm vụ đã khai báo. Thay đổi ngày đối chiếu để quan sát cảnh báo hạn.</p>}
        {permission&&<SourcePreview task={task}/>}
        <div className={styles.fields}>{tasks[task].fields.map(f=><label key={f.path}>{f.label}{f.kind==='enum'?<select required disabled={!permission||busy} value={fields[f.path]} onChange={e=>change(f.path,e.target.value)}>{f.choices.map(x=><option key={x}>{x}</option>)}</select>:<input required type={f.kind==='date'?'date':f.kind==='int'?'number':'time'} min={f.kind==='date'?'0001-01-01':f.kind==='int'?f.min:undefined} max={f.kind==='date'?'9999-12-31':f.kind==='int'?f.max:undefined} step={f.kind==='int'?1:undefined} value={fields[f.path]} disabled={!permission||busy} onChange={e=>change(f.path,e.target.value)}/>}</label>)}</div>
        <h3>3. Tạo bản nháp</h3>
        {!ready&&<p role="status">Chờ trình duyệt hỗ trợ Web Worker và SHA-256 (HTTPS hoặc localhost).</p>}
        <div className={styles.buttons}><button className="btn" disabled={!ready||!permission||busy} type="submit">{busy?'Đang kiểm tra…':'Tạo bản nháp'}</button><button className="btn secondary" type="button" onClick={reset}>{busy?'Hủy và đặt lại':'Đặt lại'}</button></div>
        {error&&<p role="alert" className={styles.error}>{error}</p>}
        <p className={styles.muted}>Không tải tệp, không gửi dữ liệu đến AI, không lưu phiên trên máy chủ.</p>
      </form>
    </section>
    {result&&<Results result={result}/>}
  </>;
}
export default function WorkspaceClient() {
  const params=useSearchParams();
  const selected=params.getAll('task');
  const valid=Array.from(params.keys()).every(k=>k==='task') && (selected.length===0||selected.length===1&&isTask(selected[0]));
  const task=selected.length===1&&isTask(selected[0])?selected[0]:null;
  const workflows=[{id:'meeting',label:'Thực hành giao ban',steps:bridge.sequence},{id:'dossier',label:'Thực hành quản lý hồ sơ',steps:bridge.dossier_sequence},{id:'research',label:'Thực hành nghiên cứu và danh mục nguồn',steps:bridge.research_sequence}];
  const active=task?workflows.find(w=>w.steps.includes(task)):undefined;
  const next=active&&task?active.steps[active.steps.indexOf(task)+1]:undefined;
  return <div className={styles.workspace} data-bridge={bridge.schema}>
    <aside className={styles.notice}>Bản thử nghiệm nội bộ · {pilotCount} mẫu chạy trong trình duyệt. SK04 vẫn khóa. Không phải bản phát hành nghiệp vụ.</aside>
    {valid&&!task&&<WorkflowPanel/>}
    {(active?[active]:workflows).map(w=><section key={w.id} className={styles.panel} aria-label={'Lộ trình '+w.label.toLowerCase()}>
      <h2>{w.label}</h2><p>Mỗi bước dùng mẫu ghim riêng, cần xác nhận lại quyền. Danh sách dưới đây mở từng mẫu riêng. Để chuyển dữ kiện có rà soát, dùng mục Thực hành theo luồng.</p>
      <ol className={styles.sequence}>{w.steps.filter(isTask).map(id=><li key={id}><Link href={href(id)} aria-current={valid&&task===id?'step':undefined}>{tasks[id].title}</Link></li>)}</ol>
    </section>)}
    <nav className={valid&&task?styles.compactTasks:styles.tasks} aria-label="Chọn tác vụ">{(Object.keys(tasks) as TaskId[]).map(id=><Link key={id} href={href(id)} className={styles.task} aria-current={valid&&id===task?'page':undefined}><span>{id.slice(0,4)}</span><strong>{tasks[id].title}</strong>{(!valid||!task)&&<small>{descriptions[id]}</small>}</Link>)}</nav>
    {!valid?<p role="alert" className={styles.error}>Tác vụ hoặc tham số không hợp lệ / đang khóa. Không có dữ liệu được xử lý. Chọn lại một trong {pilotCount} mẫu được phép.</p>:task?<Practice key={task} task={task}/>:<p className={styles.panel}>Chọn một tác vụ ở trên để thực hành.</p>}
    {valid&&isTask(next)&&<div className={styles.buttons}><Link className="btn secondary" href={href(next)}>Bước thực hành tiếp theo</Link></div>}
    <details className={styles.panel} aria-label="Trạng thái kết nối Skill"><summary>Trạng thái kết nối 10 Skill</summary>
      <p>{pilotCount} tác vụ pilot, {pendingCount} chưa kết nối, {blockedCount} alias cũ bị chặn; SK04 khóa riêng. Chỉ các tác vụ pilot có thể chạy.</p>
      {bridge.skills.map(skill=><section key={skill.id}><h3>{skill.id} · {skill.title}</h3>{skill.id==='SK04'?<p>Đang khóa (T13 0/3, T11 0/3 khóa).</p>:<ul>{bridge.tasks.filter(t=>t.id.startsWith(skill.id+':')).map(t=><li key={t.id}>{isTask(t.id)?<Link href={href(t.id)}>{t.title}</Link>:t.title} — {t.state==='PILOT'?'Mẫu pilot':t.state==='LEGACY_ALIAS_BLOCKED'?'Alias cũ bị chặn':'Chưa kết nối'}</li>)}</ul>}</section>)}
    </details>
    <div className={styles.buttons}><Link href="/lab/"  className="back">Quay lại phòng thực hành</Link>{valid&&task&&<><Link href={'/learn/'+lessonReturn[task]+'/#muc-3'}>Quay lại bài liên quan</Link><Link href="/ung-dung/">Thư viện ứng dụng</Link></>}</div>
  </div>;
}
