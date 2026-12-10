import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { lessons, skill } from "@/lib/content";

export const metadata: Metadata = { title: "Tài nguyên" };

export default function Resources() {
  return (
    <div className="shell section">
      <header className="page-heading"><h1>Tài nguyên</h1><p>Tài liệu học viên, dữ liệu giả lập và nguồn pháp luật chính thức.</p></header>
      <section className="resource-section">
        <h2>Tài liệu đào tạo và biểu mẫu</h2>
        <ul className="resource-list">
          <li><Link href="/learn">Giáo trình và bài tập B01–B08</Link></li>
          <li><Link href={skill.href + "#input"}>Phiếu nhập SK01</Link></li>
          <li><Link href={skill.href + "#draft"}>Khung nội dung dự thảo SK01</Link></li>
          <li><Link href={skill.href + "#checklist"}>Checklist kiểm duyệt SK01</Link></li>
        </ul>
      </section>
      <section className="resource-section">
        <h2>Dữ liệu giả lập</h2>
        <ul className="resource-list">
          {lessons.map((lesson) => (
            <li key={lesson.code}><a href={lesson.dataset} download>
              <Download size={18} aria-hidden /> {lesson.code} · {lesson.title} (.txt)
            </a></li>
          ))}
        </ul>
      </section>
      <section className="resource-section" id="official">
        <h2>Nguồn pháp luật chính thức</h2>
        <p>Đối chiếu bản gốc, điều khoản, hiệu lực và phạm vi áp dụng trước khi viện dẫn.</p>
        <ul className="resource-list">
          <li><a href="https://vanban.chinhphu.vn/">Cổng văn bản Chính phủ <ExternalLink size={16} aria-hidden /></a></li>
          <li><a href="https://vbpl.vn/">Cơ sở dữ liệu quốc gia về văn bản pháp luật <ExternalLink size={16} aria-hidden /></a></li>
          <li><a href="https://vanban.chinhphu.vn/?docid=199378&pageid=27160">Nghị định 30/2020/NĐ-CP về công tác văn thư <ExternalLink size={16} aria-hidden /></a></li>
        </ul>
      </section>
    </div>
  );
}
