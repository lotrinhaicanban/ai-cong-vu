import type { Metadata } from "next";
import { SkillCards } from "@/components/catalog";
export const metadata: Metadata = { title: "AI Skills" };

export default function Skills() {
  return (
    <div className="shell section">
      <header className="page-heading"><h1>Thư viện AI Skills</h1><p>Hướng dẫn có thể tái sử dụng cho từng công việc hành chính.</p></header>
      <section aria-label="Danh sách AI Skills"><h2>Danh mục V1</h2><SkillCards /></section>
    </div>
  );
}
