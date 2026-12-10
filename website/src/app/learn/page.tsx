import type { Metadata } from "next";
import { LessonCards } from "@/components/catalog";

export const metadata: Metadata = { title: "Giáo trình" };
export default function Learn() {
  return (
    <div className="shell section">
      <header className="page-heading"><h1>Giáo trình</h1><p>8 bài học dành cho người mới. Các bài đang ở bản nháp và chưa dạy thử.</p></header>
      <section aria-label="Danh sách bài học"><h2>Lộ trình B01–B08</h2><LessonCards objectives /></section>
    </div>
  );
}
