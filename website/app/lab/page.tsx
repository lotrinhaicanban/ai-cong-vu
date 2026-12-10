'use client';

import { useState } from 'react';
import skills from '../../content/skills.json';
import lessons from '../../content/lessons.json';
import Copy from '../../components/copy';

export default function Lab() {
  const [skillSlug, setSkillSlug] = useState(skills[0].slug);
  const [lessonSlug, setLessonSlug] = useState(lessons[2].slug);
  const skill = skills.find(({ slug }) => slug === skillSlug) ?? skills[0];
  const lesson = lessons.find(({ slug }) => slug === lessonSlug) ?? lessons[2];

  return (
    <>
      <h1>Phòng thực hành</h1>
      <p>Mở chat mới trên ChatGPT. Chọn Skill, sao chép hướng dẫn và dữ liệu giả lập, rồi điền phiếu nhập trong chat. Bạn tự kiểm tra và gửi nội dung.</p>
      <article>
        <label htmlFor="skill">Chọn Skill</label>
        <select id="skill" value={skillSlug} onChange={(event) => setSkillSlug(event.target.value)}>
          {skills.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
        </select>
        <Copy key={skill.slug} value={skill.prompt} label="Sao chép hướng dẫn" />
        <details><summary>Xem toàn bộ hướng dẫn</summary><pre>{skill.prompt}</pre></details>
        <label htmlFor="lesson">Chọn dữ liệu giả lập</label>
        <select id="lesson" value={lessonSlug} onChange={(event) => setLessonSlug(event.target.value)}>
          {lessons.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
        </select>
        <Copy key={lesson.slug} value={lesson.data} label="Sao chép dữ liệu" />
        <details><summary>Xem dữ liệu giả lập</summary><pre>{lesson.data}</pre></details>
        <p>Chọn dữ liệu phù hợp với phạm vi Skill, điền trường bắt buộc và xác nhận quyền sử dụng trước khi gửi.</p>
        <a className="btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Mở ChatGPT</a>
      </article>
      <h2>Tự kiểm tra</h2>
      <p>Đúng nguồn? Có thông tin thiếu? Số liệu đã tính lại? Có căn cứ chưa xác minh? Chỉ là dự thảo, chưa ký hoặc phát hành.</p>
    </>
  );
}
