import { PlatformPicker } from '../../components/platform';
import Link from 'next/link';
import Image from 'next/image';
import lessons from '../../content/lessons.json';
import { LearningAction, LessonStatus, ProgressBar, ResetProgress } from '../../components/progress';
import { Icon } from '../../components/icon';

import { lessonOverview } from '../../components/lesson-guides';

export default function Learn() {
  const course = lessons.map(lesson => {
    const [code, title] = lesson.title.split(' — ');
    return { code, title, href: '/learn/' + lesson.slug, ...lessonOverview(code) };
  });

  return <>
    <section className="hero learning-hero studio-hero">
      <div>
        <h1>Giáo trình AI Công Vụ</h1>
        <p>Làm quen với AI, thực hành công việc, rồi tự kiểm bản nháp.</p>
        <LearningAction course={course.map(({ code, href }) => ({ code, href }))} />
      </div>
      <div className="course-overview">
        <p>8 buổi · 90 phút mỗi buổi</p>
        <p>30% lý thuyết · 70% thực hành</p>
        <ProgressBar showStorageNotice />
        <p className="progress-note">Tiến độ do bạn tự đánh dấu để dễ theo dõi việc học.</p>
        <ResetProgress />
      </div>
    </section>
    <section className="section" aria-labelledby="course-lessons-title">
      <h2 id="course-lessons-title" tabIndex={-1}>Lộ trình 8 bài</h2>
      <p className="course-map">B01–B02 Làm quen · B03–B07 Thực hành · B08 Tổng hợp</p>
      <ol className="course-lessons studio-course">
        {course.map(({ code, title, href, goal, topic }) => (
          <li key={code}>
            <Link className="card card-link course-card" href={href}>
              <div className="card-meta"><span className="course-topic"><Image src={`/illustrations/topic-${topic}.svg`} width={54} height={43} alt="" unoptimized /><span className="pill">{code}</span></span><LessonStatus code={code} showIncomplete /></div>
              <h3>{title}</h3>
              <p>{goal}</p>
              <div className="card-meta muted studio-course-tail"><span><Icon name="clock" size={16} />90 phút</span><Icon name="arrow" size={18} /></div>
            </Link>
          </li>
        ))}
      </ol>
      <PlatformPicker />
    </section>
  </>;
}
