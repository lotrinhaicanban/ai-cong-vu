import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Layers, ShieldCheck } from "lucide-react";
import { LessonCards, SkillCards } from "@/components/catalog";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">NỀN TẢNG ĐÀO TẠO THỬ NGHIỆM</p>
            <h1>Học AI cho<br />công việc hành chính</h1>
            <p className="hero-description">Dành cho cán bộ, công chức mới bắt đầu. Học cách giao việc cho AI, thực hành với dữ liệu giả lập và kiểm tra kết quả trước khi sử dụng.</p>
            <div className="actions">
              <Link href="/learn" className="button primary">Bắt đầu học <ArrowRight size={19} aria-hidden /></Link>
              <Link href="/skills" className="button hero-secondary">Khám phá AI Skills</Link>
            </div>
          </div>
          <aside className="hero-panel" aria-label="Nội dung đào tạo">
            <div><span className="hero-icon"><BookOpen aria-hidden /></span><p><strong>8 bài học</strong><span>Từ làm quen đến thực hành tổng hợp</span></p></div>
            <div><span className="hero-icon"><Layers aria-hidden /></span><p><strong>5 AI Skills dự kiến</strong><span>SK01 đã có bản nháp soạn công văn</span></p></div>
            <div><span className="hero-icon"><FlaskConical aria-hidden /></span><p><strong>Phòng thực hành SK01</strong><span>Tạo Prompt ngay trên trình duyệt</span></p></div>
          </aside>
        </div>
      </section>
      <section className="shell section">
        <div className="section-head"><h2>Lộ trình học tập</h2><Link href="/learn">Xem giáo trình <ArrowRight size={16} aria-hidden /></Link></div>
        <LessonCards />
      </section>
      <section className="band">
        <div className="shell section">
          <div className="section-head"><h2>Thư viện AI Skills</h2><Link href="/skills">Xem thư viện <ArrowRight size={16} aria-hidden /></Link></div>
          <SkillCards />
        </div>
      </section>
      <section className="shell section">
        <div className="safety-panel"><ShieldCheck size={32} aria-hidden /><div>
          <h2>Thực hành an toàn</h2>
          <p>Dùng dữ liệu giả lập hoặc tài liệu công khai được phép. Tự đối chiếu nguồn và kiểm tra bản nháp AI tạo ra.</p>
          <Link href="/safety">Đọc hướng dẫn an toàn <ArrowRight size={17} aria-hidden /></Link>
        </div></div>
      </section>
    </>
  );
}
