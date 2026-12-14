import { PlatformPicker } from '../../components/platform';
import Link from 'next/link';
import Image from 'next/image';
import lessons from '../../content/lessons.json';
import { LearningAction, LessonStatus, ProgressBar, ResetProgress } from '../../components/progress';
import { Icon } from '../../components/icon';

const topics = ['ai', 'learning', 'document', 'digitization', 'data', 'safety', 'ai', 'verification'];

const goals = [
  'Viết bản nháp nhắc họp và kiểm tra từng chi tiết với dữ liệu giả lập.',
  'Viết yêu cầu có đủ năm thành phần và kiểm tra kết quả tổng hợp tiến độ.',
  'Soạn bản nháp văn bản hành chính và đối chiếu với thông tin nguồn.',
  'Trích dữ liệu từ bản chép giả lập, giữ vị trí nguồn và đánh dấu chỗ mờ.',
  'Tính và kiểm tra số liệu trước khi viết báo cáo ngắn.',
  'Đối chiếu căn cứ với nguồn chính thức, ghi phạm vi và phần chưa xác minh.',
  'Dùng lại hướng dẫn AI Skill trong hai cuộc trò chuyện và kiểm tra kết quả.',
  'Tạo ba đầu ra, đối chiếu nguồn và sửa lỗi trong bài tập tổng hợp.',
];

export default function Learn() {
  const course = lessons.map((lesson, index) => {
    const [code, title] = lesson.title.split(' — ');
    return { code, title, href: '/learn/' + lesson.slug, goal: goals[index], topic: topics[index] };
  });

  return <>
    <section className="hero learning-hero studio-hero">
      <div>
        <h1>Giáo trình AI Công Vụ</h1>
        <p>Học từng bước, từ làm quen với AI đến thực hành các công việc hành chính bằng dữ liệu giả lập.</p>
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
    <PlatformPicker />
    <section className="section" aria-labelledby="course-lessons-title">
      <h2 id="course-lessons-title" tabIndex={-1}>Lộ trình 8 bài</h2>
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
    </section>
  </>;
}
