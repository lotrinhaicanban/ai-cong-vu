import Image from 'next/image';
import Link from 'next/link';
import { Icon, type IconName } from '../components/icon';
import { LearningAction } from '../components/progress';
import lessons from '../content/lessons.json';

const choices: { href: string; icon: IconName; title: string; detail: string }[] = [
  { href: '/lab', icon: 'lab', title: 'Thực hành ngay', detail: 'Thử một tác vụ với dữ liệu giả lập.' },
  { href: '/skills', icon: 'layers', title: 'Tìm AI Skill', detail: 'Xem hướng dẫn theo công việc.' },
  { href: '/safety', icon: 'shield', title: 'Kiểm tra trước khi gửi', detail: 'Nhận biết dữ liệu được phép dùng.' },
];

export default function Home() {
  const course = lessons.map(row => ({ code: row.title.split(' — ')[0], href: '/learn/' + row.slug }));
  return <>
    <section className="hero visual-hero studio-hero">
      <div><h1>Học để làm,<br /> dùng để <span className="hero-keep">phát triển</span></h1>
        <p>Học dùng AI qua công việc hành chính. Từ lời nhắc họp đầu tiên đến một bản nháp bạn tự kiểm chứng.</p>
        <LearningAction course={course} reviewHref="/learn/" />
        <p><a href="/gioi-thieu/">Giới thiệu khóa học</a> · 16 slide · 10–15 phút</p>
      </div>
      <figure><Image src="/illustrations/digital-workspace.svg" width={720} height={480} alt="Bàn làm việc số với bản nháp trên màn hình và tài liệu đã đối chiếu" loading="eager" unoptimized /><figcaption>AI hỗ trợ soạn thảo. Bạn chịu trách nhiệm kiểm chứng.</figcaption></figure>
    </section>
    <ul className="learning-facts" aria-label="Chương trình học">
      <li><Icon name="book" /><strong>8 bài</strong><span>90 phút mỗi buổi</span></li>
      <li><Icon name="layers" /><strong>5 Skill</strong><span>theo nghiệp vụ</span></li>
      <li><Icon name="lab" /><strong>70%</strong><span>thực hành</span></li>
    </ul>
    <section className="section studio-index"><h2>Bạn muốn làm gì?</h2>
      <ul className="needs-list">{choices.map(({ href, icon, title, detail }) => <li key={href}>
        <Link className="card shortcut" href={href}><span className="icon-tile"><Icon name={icon} /></span><div><h3>{title}</h3><p>{detail}</p></div><Icon name="arrow" size={18} /></Link>
      </li>)}</ul>
    </section>
    <section className="section studio-route"><h2>Lộ trình từ làm quen đến tự làm</h2>
      <ol className="roadmap-stages"><li><strong>B01–B02</strong><span>Làm quen và giao việc cho AI</span></li><li><strong>B03–B07</strong><span>Thực hành theo nghiệp vụ</span></li><li><strong>B08</strong><span>Vận dụng trong bài tổng hợp</span></li></ol>
      <Link className="text-action" href="/learn/">Xem đủ 8 bài <Icon name="arrow" size={18} /></Link>
    </section>
  </>;
}
