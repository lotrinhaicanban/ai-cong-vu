'use client';

import { useState } from 'react';
import skills from '../../content/skills.json';
import lessons from '../../content/lessons.json';
import Copy from '../../components/copy';
import { Icon } from '../../components/icon';

const checks = ['Đúng nguồn?', 'Có thông tin thiếu?', 'Số liệu đã tính lại?', 'Có căn cứ chưa xác minh?', 'Chỉ là dự thảo, chưa ký hoặc phát hành.'];

export default function Lab() {
  const [skillSlug, setSkillSlug] = useState(skills[0].slug);
  const [lessonSlug, setLessonSlug] = useState(lessons[2].slug);
  const skill = skills.find(entry => entry.slug === skillSlug) ?? skills[0];
  const lesson = lessons.find(entry => entry.slug === lessonSlug) ?? lessons[2];

  return <>
    <header className="page-heading"><h1>Phòng thực hành</h1><p>Mở chat mới trên ChatGPT. Chọn Skill, sao chép hướng dẫn và dữ liệu giả lập, rồi điền phiếu nhập trong chat. Bạn tự kiểm tra và gửi nội dung.</p></header>
    <div className="lab-grid">
      <section className="reading-card"><h2><span className="step">1</span>Chọn Skill</h2>
        <label htmlFor="skill">Hướng dẫn nghiệp vụ</label>
        <select id="skill" value={skillSlug} onChange={event => setSkillSlug(event.target.value)}>{skills.map(entry => <option key={entry.slug} value={entry.slug}>{entry.title}</option>)}</select>
        <Copy key={skill.slug} value={skill.prompt} label="Sao chép prompt" />
        <details className="accordion"><summary>Xem toàn bộ hướng dẫn</summary><div className="accordion-body"><pre>{skill.prompt}</pre></div></details>
      </section>
      <section className="reading-card"><h2><span className="step">2</span>Chọn dữ liệu giả lập</h2>
        <label htmlFor="lesson">Dữ liệu theo bài học</label>
        <select id="lesson" value={lessonSlug} onChange={event => setLessonSlug(event.target.value)}>{lessons.map(entry => <option key={entry.slug} value={entry.slug}>{entry.title}</option>)}</select>
        <Copy key={lesson.slug} value={lesson.data} label="Sao chép dữ liệu" />
        <details className="accordion"><summary>Xem dữ liệu giả lập</summary><div className="accordion-body"><pre>{lesson.data}</pre></div></details>
      </section>
    </div>
    <section className="reading-card practice"><h2><span className="step">3</span>Thực hành và kiểm tra kết quả</h2>
      <p>Chọn dữ liệu phù hợp với phạm vi Skill, điền trường bắt buộc và xác nhận quyền sử dụng trước khi gửi.</p>
      <a className="btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Mở ChatGPT <Icon name="arrow" size={17} /></a>
      <div className="checklist" key={skill.slug + lesson.slug}>{checks.map(check => <label key={check}><input type="checkbox" />{check}</label>)}</div>
    </section>
  </>;
}
