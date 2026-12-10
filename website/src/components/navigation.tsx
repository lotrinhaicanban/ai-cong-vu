"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "lucide-react";

const links = [
  ["/", "Trang chủ"], ["/learn", "Học tập"], ["/skills", "AI Skills"],
  ["/lab", "Thực hành"], ["/resources", "Tài nguyên"], ["/safety", "An toàn"],
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/">
          <span className="brand-icon"><BookOpen size={22} aria-hidden /></span> AI Công Vụ
        </Link>
        <nav aria-label="Điều hướng chính">
          {links.map(([href, title]) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
            return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{title}</Link>;
          })}
        </nav>
      </div>
    </header>
  );
}
