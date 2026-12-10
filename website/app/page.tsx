import Link from 'next/link';
import { LessonCards, SkillCards } from '../components/catalog';
import { Icon, type IconName } from '../components/icon';
import { ProgressBar } from '../components/progress';

const shortcuts: { href: string; name: string; description: string; icon: IconName }[] = [
  { href: '/lab', name: 'Phòng thực hành', description: 'Chọn Skill và sao chép dữ liệu giả lập.', icon: 'lab' },
  { href: '/resources', name: 'Thư viện văn thư', description: 'Tra nguồn chính thức và phạm vi đã xác minh.', icon: 'file' },
  { href: '/safety', name: 'An toàn AI', description: 'Kiểm tra dữ liệu trước khi gửi và đối chiếu sau khi nhận.', icon: 'shield' },
];

export default function Home() {
  return <>
    <section className="hero">
      <div><h1>Học để làm,<br />dùng để phát triển</h1><p>Ứng dụng AI vào công việc hằng ngày của cán bộ, công chức mới bắt đầu.</p>
      <div className="actions"><Link className="btn" href="/learn">Bắt đầu học <Icon name="arrow" size={18} /></Link><Link className="btn secondary" href="/lab">Thực hành ngay</Link></div></div>
      <aside className="hero-guide" aria-label="Nội dung chương trình">
        <div><Icon name="book" /><span><strong>8 bài học</strong><small>Từ làm quen đến thực hành tổng hợp</small></span></div>
        <div><Icon name="layers" /><span><strong>5 AI Skill</strong><small>Hướng dẫn theo nghiệp vụ</small></span></div>
        <div><Icon name="clock" /><span><strong>12 giờ học</strong><small>90 phút mỗi buổi</small></span></div>
      </aside>
    </section>
    <div className="shortcut-grid">{shortcuts.map(item => <Link href={item.href} key={item.href} className="card shortcut"><span className="icon-tile"><Icon name={item.icon} /></span><div><h2>{item.name}</h2><p>{item.description}</p></div><Icon name="arrow" size={18} /></Link>)}</div>
    <section className="section"><div className="section-heading"><h2>Lộ trình học tập</h2><Link href="/learn">Xem giáo trình <Icon name="arrow" size={17} /></Link></div><ProgressBar /><LessonCards /></section>
    <section className="section"><div className="section-heading"><h2>Thư viện AI Skill</h2><Link href="/skills">Xem thư viện <Icon name="arrow" size={17} /></Link></div><SkillCards /></section>
  </>;
}
