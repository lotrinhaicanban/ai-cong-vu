'use client';

import { useState } from 'react';

const options = [
  { label: 'Dùng ngay vì câu trả lời nghe thuyết phục', feedback: 'Giọng văn tự tin không chứng minh thông tin đúng. Hãy đối chiếu nguồn trước khi dùng.' },
  { label: 'Đối chiếu thông tin với nguồn được phép', feedback: 'Đúng. Bạn cần kiểm tra nguồn, sửa điểm sai và xác nhận bản nháp trước khi dùng.' },
  { label: 'Yêu cầu AI tự xác nhận là đúng', feedback: 'AI có thể lặp lại lỗi. Người sử dụng cần tự đối chiếu với nguồn được phép.' },
];

export function KnowledgeCheck() {
  const [choice, setChoice] = useState<number>();
  return <div className="knowledge-check">
    <fieldset><legend>Khi AI trả lời rất tự tin, bạn nên làm gì trước khi dùng?</legend>
      {options.map(({ label }, index) => <label key={label}><input type="radio" name="b01-knowledge" checked={choice === index} onChange={() => setChoice(index)} />{label}</label>)}
    </fieldset>
    <p role="status">{choice === undefined ? '' : options[choice].feedback}</p>
  </div>;
}
