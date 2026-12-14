'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import Copy from '../../components/copy';
import { Accordion } from '../../components/reading';
import { PlatformPicker, Advice, OpenPlatform, skillText, usePlatform } from '../../components/platform';
import type { Task } from './tasks';

function Review({ checks }: { checks: readonly string[] }) {
  const [done, setDone] = useState<string[]>([]);
  const criteria = [...checks, 'Tôi đã rà thông tin AI tự thêm và giữ kết quả ở dạng dự thảo, chưa ký hoặc phát hành.'];
  return <section className="reading-card">
    <h2><span className="step">4</span>Kiểm chứng và tự đánh giá</h2>
    <p>Mở lại dữ liệu ở bước 2. Chỉ đánh dấu những mục bạn đã kiểm tra.</p>
    <div className="checklist">{criteria.map(item => <label key={item}>
      <input type="checkbox" checked={done.includes(item)} onChange={event =>
        setDone(event.target.checked ? [...done, item] : done.filter(value => value !== item))} />{item}
    </label>)}</div>
    <p role="status">Đã tự kiểm {done.length}/{criteria.length}. {done.length === criteria.length
      ? 'Nếu còn sai lệch, sửa theo nguồn rồi kiểm tra lại.'
      : 'Đối chiếu các mục còn lại trước khi kết thúc.'}</p>
    <p>Chỉ ghi nhận trên trang đang mở. Tự kiểm không cấp chứng nhận hay đánh dấu hoàn thành bài học.</p>
    <button type="button" className="btn secondary" onClick={() => setDone([])}>Làm lại tự kiểm</button>
  </section>;
}

function Session({ task }: { task: Task }) {
  const [ready, setReady] = useState(false);
  const { lesson, skill } = task;
  const provider = usePlatform();
  const prompt = skill ? (skill.prompt && skillText(skill.prompt, provider)) : lesson.prompt;
  return <>
    <PlatformPicker />
    <section className="reading-card practice">
      <h2><span className="step">2</span>Kiểm tra nguồn và quyền sử dụng</h2>
      <p><Link href={'/learn/' + lesson.slug}>{lesson.title}</Link></p>
      {skill && <p><Link href={'/skills/' + skill.slug}>{skill.title.split(' — ')[0]}</Link> · Bản nháp</p>}
      <pre>{lesson.data}</pre>
      {task.query.startsWith('skill=SK02&lesson=B02') &&
        <Accordion title="Đọc bối cảnh B02"><pre>{lesson.prompt}</pre></Accordion>}
      <p>{task.hint}</p>
      <p>Nếu gặp hồ sơ thật, dữ liệu cá nhân, nội bộ hoặc chưa rõ quyền, hãy dừng và xem <Link href="/safety">quy tắc an toàn</Link>.</p>
      <div className="checklist"><label>
        <input id="permission" type="checkbox" checked={ready} onChange={event => setReady(event.target.checked)} />
        Tôi đã kiểm tra và chỉ dùng dữ liệu giả lập được phép ở trên.
      </label></div>
    </section>
    {ready && prompt === null ? <>
      <section className="reading-card">
        <h2><span className="step">3</span>Tự đối chiếu trên biểu mẫu</h2>
        <p>SK04 đang hoàn thiện. Không gửi bản chép cho AI. Đối chiếu từng ô với nguồn ở bước 2 và ghi riêng chỗ chưa xác định.</p>
        <a className="btn secondary" href="/toolkit/sk04-form.md" download>Tải biểu mẫu MD</a>
      </section>
      <Review checks={task.checks} />
    </> : ready && prompt ? <>
      <section className="reading-card">
        <h2><span className="step">3</span>Thực hành trên {provider.name}</h2>
        <p>Mở cuộc trò chuyện mới. Sao chép và dán prompt trước, rồi mới sao chép dữ liệu để tránh ghi đè.</p>
        <Advice />
        <OpenPlatform />
        <div className="lab-grid">
          <div>
            <Copy key={provider.id} value={prompt} label="Sao chép prompt" />
            <Accordion title="Xem prompt nguyên văn"><pre>{prompt}</pre></Accordion>
          </div>
          <div>
            <Copy value={lesson.data} label="Sao chép dữ liệu" />
            <Accordion title="Xem dữ liệu giả lập"><pre>{lesson.data}</pre></Accordion>
          </div>
        </div>
        {skill && <p>Giữ phần hướng dẫn tự chứa và phiếu nhập trong chat. Điền phiếu, xác nhận quyền ngay trong phiếu và nêu rõ thông tin thiếu.</p>}
        <p>Kiểm tra toàn bộ tin nhắn rồi tự gửi. Nếu AI hỏi thêm, chỉ dùng thông tin có trong nguồn.</p>
      </section>
      <Review checks={task.checks} />
    </> : <p role="status">Xác nhận ở bước 2 để mở phần thực hành và tự kiểm.</p>}
  </>;
}

// Compare the whole query so duplicate, unknown and conflicting keys fail closed.
function resolveTask(params: URLSearchParams, practice: Task[], drills: Task[]) {
  params.sort();
  const query = params.toString();
  if (!query) return practice[0];
  return [...practice, ...drills].find(task => {
    const expected = new URLSearchParams(task.query);
    expected.sort();
    return query === expected.toString() ||
      (task.skill && query === 'skill=' + expected.get('skill'));
  });
}
export default function Workspace({ practice, drills, unavailable }: {
  practice: Task[]; drills: Task[]; unavailable: string;
}) {
  const params = useSearchParams();
  const task = resolveTask(new URLSearchParams(params.toString()), practice, drills);
  const limited = params.toString() === 'skill=SK05';
  return <div className="reading-main lab">
    <section className="reading-card">
      <h2><span className="step">1</span>Chọn nhiệm vụ</h2>
      <label htmlFor="task">Học theo bài hoặc luyện một Skill với dữ liệu phù hợp</label>
      <select id="task" value={task?.query ?? (limited ? 'skill=SK05' : '')}
        onChange={event => window.history.replaceState(null, '', '?' + event.target.value)}>
        <option disabled value="">Chọn lại nhiệm vụ</option>
        <optgroup label="Theo bài học">{practice.map(item => <option key={item.query} value={item.query}>{item.label}</option>)}</optgroup>
        <optgroup label="Luyện Skill · Bản nháp">{drills.map(item => <option key={item.query} value={item.query}>{item.label}</option>)}
          <option value="skill=SK05">SK05 · Kiểm tra thể thức</option>
        </optgroup>
      </select>
      <div role="status">{task ? <strong>{task.label}</strong> : limited
        ? <p>Chưa có công văn hoặc báo cáo độc lập phù hợp trong 8 bộ dữ liệu. Xem <Link href={'/skills/' + unavailable}>hướng dẫn SK05</Link> hoặc chọn nhiệm vụ khác.</p>
        : <p>Liên kết không hợp lệ hoặc dữ liệu không phù hợp. Hãy chọn lại nhiệm vụ.</p>}</div>
    </section>
    {task && <Session key={task.query} task={task} />}
  </div>;
}
