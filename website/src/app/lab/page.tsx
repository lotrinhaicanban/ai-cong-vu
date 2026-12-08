import type { Metadata } from "next";
import Link from "next/link";
import { LabForm } from "@/components/lab-form";
import { skill } from "@/lib/content";

export const metadata: Metadata = { title: "Phòng thực hành" };

export default function Lab() {
  return (
    <div className="shell section">
      <header className="page-heading">
        <h1>Phòng thực hành</h1>
        <p>SK01 v{skill.version} · Soạn thảo công văn · Bản nháp</p>
      </header>
      <p className="notice">Chỉ điền tình huống giả lập hoặc thông tin công khai được phép. Tránh hồ sơ thật, dữ liệu cá nhân, tài liệu nội bộ và bí mật nhà nước. <Link href="/safety">Hướng dẫn an toàn</Link></p>
      <LabForm instructions={skill.instructions} />
    </div>
  );
}
