import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AI Công Vụ", template: "%s | AI Công Vụ" },
  description: "Giáo trình và phòng thực hành AI dành cho cán bộ, công chức mới bắt đầu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <a className="skip" href="#main">Đến nội dung chính</a>
        <Navigation />
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div><Link href="/" className="footer-brand">AI Công Vụ</Link><p>Đào tạo AI cho cán bộ, công chức và nhân viên các phòng ban.</p></div>
            <div><strong>Website v1.0.0 · Thử nghiệm</strong><p>Giáo trình và AI Skills đang ở bản nháp, chưa duyệt chuyên môn.</p></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
