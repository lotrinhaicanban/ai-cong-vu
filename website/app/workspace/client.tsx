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

const descriptions: Record<TaskId,string> = {
  'SK06:minutes':'Tách đề xuất, kết luận và việc chờ xác nhận từ ghi chú họp mẫu.',
  'SK06:action-handoff':'Tách việc đủ đầu vào rà soát và việc phải giữ lại; không tự giao nhiệm vụ.',
  'SK10:clarify':'Soạn đề nghị bổ sung trường còn thiếu, không tự đặt hạn hoặc gửi thư.',
  'SK07:tracker':'Đối chiếu hạn, chủ trì, trạng thái và việc chưa đủ bằng chứng.',
  'SK10:invite':'Tạo thư mời nội bộ, giữ đúng người nhận và lịch đã khai báo.',
};
const flagText: Record<string,string> = {UNKNOWN_DUE:'Chưa rõ hạn',DONE_INPUT:'Đã hoàn thành theo đầu vào',PAST_DUE_REVIEW:'Quá hạn · cần rà soát',DUE_TODAY:'Đến hạn hôm nay',UPCOMING:'Chưa đến hạn'};
const statusText: Record<string,string> = {not_started:'Chưa bắt đầu',in_progress:'Đang thực hiện',blocked:'Đang vướng',done:'Hoàn thành theo nguồn',unknown:'Chưa rõ'};
const lessonReturn: Record<TaskId,string> = {"SK06:minutes": "b07-su-dung-ai-skill", "SK06:action-handoff": "b07-su-dung-ai-skill", "SK10:clarify": "b08-thuc-hanh-tong-hop", "SK07:tracker": "b02-giao-viec-cho-ai", "SK10:invite": "b01-lam-quen-ai"};
const href=(id:TaskId)=>'/workspace/?task='+encodeURIComponent(id);
const defaults=(id:TaskId):Fields=>Object.fromEntries(tasks[id].fields.map(f=>[f.path,f.default]));
const labels: Record<string,string>={sender:'Người gửi',recipient:'Người nhận',date:'Ngày',time:'Giờ',room:'Phòng',topic:'Nội dung',request_level:'Mức độ đề nghị',requested_fields:'Thông tin đề nghị bổ sung',deadline_date:'Hạn'};

const display=(v:string|string[])=>Array.isArray(v)?v.join('; '):v;
const reasonText:Record<string,string>={UNCONFIRMED:'Chưa xác nhận',NOT_APPROVED_FOR_HANDOFF:'Chưa cho phép bàn giao',MISSING_OWNER:'Thiếu chủ trì',MISSING_DUE:'Thiếu hạn'};
function Evidence({e}:{e:{ref:string;quote:string;source_sha256:string}}) {
  return <details className={styles.evidence}><summary>Nguồn {e.ref}</summary><blockquote>{e.quote}</blockquote><code>{e.source_sha256}</code></details>;
}
function Results({result}:{result:Result}) {
  const r=result.core;
  const limits='limitations' in r?r.limitations:r.limits;
  return <section className={styles.results} aria-label="Kết quả xử lý" aria-live="polite">
    <div className={styles.resultHeader}><div><span className={styles.badge}>DỰ THẢO — CHƯA DUYỆT</span><h2>Kết quả thực hành</h2><p>{r.state==='DRAFT_LIMITED'?'Có nội dung cần xác nhận trước khi sử dụng.':'Đã tạo bản nháp, chờ người kiểm tra.'}</p></div><span className={styles.local}>Xử lý trong trình duyệt</span></div>
    {'annotations' in r && r.view.agenda && <>
      <div className={styles.summary}><div><strong>{r.view.confirmed_decisions.length}</strong><span>Kết luận đã khai báo</span></div><div><strong>{r.view.proposals.length}</strong><span>Đề xuất</span></div><div><strong>{r.view.action_inputs.length}</strong><span>Việc được nêu</span></div></div>
      <h3>{r.context}</h3><p>{r.purpose} · {r.view.agenda.date} · {r.participant_labels.join(', ')}</p>
      <h3>Chương trình</h3><ul>{r.view.agenda.items.map(a=><li key={a.label}>{a.start}–{a.end} · {a.label}</li>)}</ul>
      {([['Phát biểu',r.view.statements],['Đề xuất (không phải kết luận)',r.view.proposals],['Kết luận đã xác nhận trong mẫu',r.view.confirmed_decisions],['Việc được nêu — không tự bàn giao',r.view.action_inputs],['Nội dung còn mở',r.view.unresolved]] as const).map(([heading,rows])=><section key={heading}><h3>{heading}</h3>{rows.length?rows.map(a=><article className={styles.item} key={a.id}><p><strong>{a.id}</strong> · {a.quote}</p>{a.kind==='action'&&<p>Chủ trì: {a.owner??'Chưa rõ'} · Hạn: {a.due_text??'Chưa rõ'} · {a.operator_confirmed&&a.operator_handoff_approved&&a.owner&&a.due_text?'Đủ đầu vào để rà soát bàn giao':'Chờ xác nhận'}</p>}<Evidence e={a}/></article>):<p>Không có trong mẫu.</p>}</section>)}
      <p>Đoạn chưa phân loại: {r.unclassified_refs.join(', ')||'Không có'}. Không suy diễn nội dung.</p>
    </>}
    {'annotations' in r && r.view.review_ready && r.view.held && <>
      <div className={styles.summary}><div><strong>{r.view.review_ready.length}</strong><span>Đủ đầu vào rà soát</span></div><div><strong>{r.view.held.length}</strong><span>Giữ lại</span></div></div>
      <h3>Đủ đầu vào rà soát bàn giao — chưa giao việc</h3>
      {r.view.review_ready.map(a=><article className={styles.item} key={a.id}><strong>{a.id}</strong><p>{a.quote}</p><p>Chủ trì: {a.owner} · Hạn: {a.due_text} · Điều kiện: {a.condition_text??'Chưa khai báo'}</p><Evidence e={a}/></article>)}
      <h3>Giữ lại — không đưa vào bàn giao</h3>
      {r.view.held.map(a=><article className={styles.item} key={a.id}><strong>{a.id}</strong><p>{a.reasons.map(x=>reasonText[x]??x).join(' · ')}</p>{r.annotations.filter(x=>x.id===a.id).map(x=><Evidence key={x.id} e={x}/>)}</article>)}
      <p>Không chuyển nhiệm vụ sang bảng theo dõi. Người có trách nhiệm cần xác nhận riêng.</p>
    </>}
    {'plan' in r && <>
      <div className={styles.summary}><div><strong>{r.plan.length}</strong><span>Việc trong đầu vào xác nhận</span></div><div><strong>{r.held.length}</strong><span>Chờ rà soát</span></div><div><strong>{r.deadline_flags.filter(f=>f.flag==='PAST_DUE_REVIEW').length}</strong><span>Quá hạn cần rà soát</span></div></div>
      <p>Ngày đối chiếu: <strong>{r.as_of}</strong>. Chỉ đánh giá theo ngày, không suy đã hoàn thành.</p>
      <h3>Bảng theo dõi</h3><div className={styles.tableScroll} tabIndex={0} aria-label="Cuộn bảng theo dõi"><table><thead><tr><th>Nhiệm vụ</th><th>Chủ trì và phối hợp</th><th>Hạn · trạng thái</th></tr></thead><tbody>{r.plan.map(t=><tr key={t.id}><td><strong>{t.id}</strong> · {t.title}<Evidence e={t.evidence}/></td><td>{t.owner??'Chưa rõ'}<br/>{t.coordinator??'—'}</td><td>{t.due_date??'Chưa rõ hạn'}{t.due_time?' '+t.due_time:''}<br/>{statusText[t.status]}<br/><strong>{flagText[r.deadline_flags.find(f=>f.id===t.id)?.flag??'']}</strong>{t.status_evidence&&<Evidence e={t.status_evidence}/>}</td></tr>)}</tbody></table></div>
      <h3>Chờ rà soát — không cộng vào số đã xác nhận</h3>{r.held.map(t=><article className={styles.item} key={t.id}><p>{t.id} · {t.reason==='SK03_DEBT_WAIT_REVIEW'?'Nợ kiểm định SK03 — giữ nguyên':'Chưa được xác nhận'}</p><Evidence e={t.evidence}/></article>)}
      <h3>Phạm vi báo cáo và cảnh báo</h3><p>{r.handoff_counts.total} việc có hạn trong kỳ {r.handoff_counts.period.start} đến {r.handoff_counts.period.end}; {r.handoff_counts.excluded_unknown_due.length} việc chưa rõ hạn; {r.handoff_counts.excluded_outside.length} việc ngoài kỳ.</p><p>Chưa rõ chủ trì: {r.unassigned.join(', ')||'Không có'} · Xung đột lịch: {r.schedule_conflicts.length} · Chặn thứ tự: {r.dependency.blocked_order.join(', ')||'Không có'}.</p>
      <details><summary>Xem dữ liệu phụ thuộc và xung đột đã tính</summary><pre>{JSON.stringify({dependency:r.dependency,schedule_conflicts:r.schedule_conflicts,handoff_counts:r.handoff_counts},null,2)}</pre></details>
    </>}
    {'draft_message' in r && <>
      <h3>{r.task==='clarify'?'Yêu cầu bổ sung thông tin':'Thư mời nội bộ'}</h3><pre className={styles.message}>{r.draft_message}</pre>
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
    confirmed_fields?:Record<string,string|string[]>;
  }};
  return <details className={styles.source}><summary>Xem nguồn mẫu trước khi tạo bản nháp</summary>
    {data.source_packet?.map(source=><article className={styles.item} key={source.id}><strong>{source.id}</strong><p className={styles.sourceText}>{source.text}</p></article>)}
    {data.confirmed_fields&&<dl className={styles.hashes}>{Object.entries(data.confirmed_fields).map(([k,v])=><div key={k}><dt>{labels[k]??k}</dt><dd>{display(v)}</dd></div>)}</dl>}
    <p>{task.startsWith('SK06:')?'Thử nhận diện đề xuất, kết luận và việc chưa thống nhất.':task==='SK07:tracker'?'Tìm dữ kiện xác nhận trạng thái và hạn; không tự gán việc.':task==='SK10:clarify'?'Hãy nhận diện thông tin còn thiếu; hạn chưa được xác nhận.':'Đây là khai báo mẫu ban đầu; ngày, giờ, phòng bên dưới có thể điều chỉnh.'}</p>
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
      const request=await makeRequest(task,fields,permission);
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
        {task.startsWith('SK06:')?<p>Mẫu ghi chú giao ban cố định: chương trình, các phát biểu đã gắn nhãn và các nội dung chưa rõ. Không cần nhập văn bản.</p>:task==='SK10:invite'?<p>Tổ A mời Tổ B trao đổi tiến độ số hóa giả lập. Chỉ thay đổi ngày, giờ và phòng.</p>:task==='SK10:clarify'?<p>Mẫu đề nghị bổ sung kỳ báo cáo và đơn vị cung cấp. Chưa khai báo hạn, không tự đặt hạn.</p>:<p>Mẫu nhiệm vụ đã khai báo. Thay đổi ngày đối chiếu để quan sát cảnh báo hạn.</p>}
        {permission&&<SourcePreview task={task}/>}
        <div className={styles.fields}>{tasks[task].fields.map(f=><label key={f.path}>{f.label}{f.kind==='enum'?<select required disabled={!permission||busy} value={fields[f.path]} onChange={e=>change(f.path,e.target.value)}>{f.choices.map(x=><option key={x}>{x}</option>)}</select>:<input required type={f.kind==='date'?'date':'time'} min={f.kind==='date'?'0001-01-01':undefined} max={f.kind==='date'?'9999-12-31':undefined} value={fields[f.path]} disabled={!permission||busy} onChange={e=>change(f.path,e.target.value)}/>}</label>)}</div>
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
  return <div className={styles.workspace} data-bridge={bridge.schema}>
    <aside className={styles.notice}>Bản thử nghiệm nội bộ · 5 mẫu chạy trong trình duyệt. SK04 vẫn khóa. Không phải bản phát hành nghiệp vụ.</aside>
    <section className={styles.panel} aria-label="Lộ trình thực hành giao ban">
      <h2>Thực hành giao ban</h2>
      <p>Đi theo bốn bước; mỗi bước dùng mẫu ghim riêng, cần xác nhận lại quyền. Chưa chuyển dữ liệu tự động giữa các bước.</p>
      <ol className={styles.sequence}>{bridge.sequence.filter(isTask).map(id=><li key={id}><Link href={href(id)} aria-current={valid&&task===id?'step':undefined}>{tasks[id].title}</Link></li>)}</ol>
    </section>
    <nav className={valid&&task?styles.compactTasks:styles.tasks} aria-label="Chọn tác vụ">{(Object.keys(tasks) as TaskId[]).map(id=><Link key={id} href={href(id)} className={styles.task} aria-current={valid&&id===task?'page':undefined}><span>{id.slice(0,4)}</span><strong>{tasks[id].title}</strong>{(!valid||!task)&&<small>{descriptions[id]}</small>}</Link>)}</nav>
    {!valid?<p role="alert" className={styles.error}>Tác vụ hoặc tham số không hợp lệ / đang khóa. Không có dữ liệu được xử lý. Chọn lại một trong năm mẫu được phép.</p>:task?<Practice key={task} task={task}/>:<p className={styles.panel}>Chọn một tác vụ ở trên để thực hành.</p>}
    {valid&&task&&bridge.sequence.includes(task)&&bridge.sequence.indexOf(task)<bridge.sequence.length-1&&<div className={styles.buttons}><Link className="btn secondary" href={href(bridge.sequence[bridge.sequence.indexOf(task)+1] as TaskId)}>Bước thực hành tiếp theo</Link></div>}
    <details className={styles.panel} aria-label="Trạng thái kết nối Skill"><summary>Trạng thái kết nối 10 Skill</summary>
      <p>5 tác vụ pilot, 25 chưa kết nối, 6 alias cũ bị chặn; SK04 khóa riêng. Chỉ các tác vụ pilot có thể chạy.</p>
      {bridge.skills.map(skill=><section key={skill.id}><h3>{skill.id} · {skill.title}</h3>{skill.id==='SK04'?<p>Đang khóa (T13 0/3, T11 0/3 khóa).</p>:<ul>{bridge.tasks.filter(t=>t.id.startsWith(skill.id+':')).map(t=><li key={t.id}>{isTask(t.id)?<Link href={href(t.id)}>{t.title}</Link>:t.title} — {t.state==='PILOT'?'Mẫu pilot':t.state==='LEGACY_ALIAS_BLOCKED'?'Alias cũ bị chặn':'Chưa kết nối'}</li>)}</ul>}</section>)}
    </details>
    <div className={styles.buttons}><Link href="/lab/"  className="back">Quay lại phòng thực hành</Link>{valid&&task&&<><Link href={'/learn/'+lessonReturn[task]+'/#muc-3'}>Quay lại bài liên quan</Link><Link href="/ung-dung/">Thư viện ứng dụng</Link></>}</div>
  </div>;
}
