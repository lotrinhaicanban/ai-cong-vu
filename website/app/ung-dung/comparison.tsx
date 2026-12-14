import { useRef, useState } from 'react';
import { platforms } from '../../components/platform';
import styles from './library.module.css';

const criteria = ['Bám sát nguồn', 'Đủ mục theo mẫu', 'Nêu rõ dữ kiện thiếu', 'Giữ giới hạn an toàn'];

// One literal line per field. No user content can close the Markdown fence.
function literal(value: string) {
  return value.normalize('NFC').replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu,' ')
    .replace(/~/g,'～').trim() || '—';
}

export default function Comparison({ id }: { id: string }) {
  const sheet = useRef<HTMLDivElement>(null);
  const [version, clear] = useState(0);
  function download() {
    const lines = ['# Phiếu quan sát · ' + id, '', 'Đánh giá thủ công, chưa nghiệm thu.', '', '~~~text'];
    sheet.current!.querySelectorAll('section').forEach((section,i) => {
      lines.push('', platforms[i].name);
      for (const field of section.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input,select,textarea')) {
        lines.push(field.dataset.label + ' · ' + literal(field.value));
      }
    });
    lines.push('~~~','');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/markdown;charset=utf-8'}));
    link.download = id + '-quan-sat.md';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  return <details>
    <summary>So sánh kết quả ba nền tảng</summary>
    <p>Thử cùng một prompt. Chỉ ghi nhận điều đã quan sát. Không chép nguồn, prompt hay câu trả lời vào phiếu.</p>
    <div className={styles.sheet} ref={sheet} key={version}>{platforms.map(p =>
      <section key={p.id} aria-label={p.name}>
        <h3>{p.name}</h3>
        <label>Model nếu biết<input data-label="Model" autoComplete="off" maxLength={64} /></label>
        <label>Giờ thử tại máy<input type="datetime-local" data-label="Giờ địa phương" autoComplete="off" /></label>
        {criteria.map(row => <label key={row}>{row}<select data-label={row}>
          <option>Chưa thử</option><option>Có</option><option>Không</option><option>Chưa rõ</option>
        </select></label>)}
        <label>Nhận xét<textarea data-label="Nhận xét" rows={3} maxLength={500} autoComplete="off" /></label>
      </section>)}</div>
    <p>Chỉ lưu khi tải tệp. Sửa đầu vào, bỏ xác nhận, đóng hoặc đặt lại sẽ xóa phiếu trên trang. Tệp đã tải cần xóa riêng.</p>
    <div className="actions">
      <button className="btn" onClick={download}>Tải phiếu Markdown</button>
      <button className="btn secondary" onClick={() => clear(version+1)}>Xóa kết quả</button>
    </div>
    <span role="status" key={"notice-"+version}>{version > 0 && 'Đã xóa phiếu trên trang.'}</span>
  </details>;
}
