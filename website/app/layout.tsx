import { PlatformProvider } from '../components/platform';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import lessons from '../content/lessons.json';
import { Icon } from '../components/icon';
import { Navigation } from '../components/navigation';
import { ThemeToggle } from '../components/theme';
import { ProgressProvider } from '../components/progress';
import './style.css';

const learningFont = localFont({
  src: [
    { path: './fonts/be-vietnam-pro-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/be-vietnam-pro-medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/be-vietnam-pro-semibold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/be-vietnam-pro-bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/be-vietnam-pro-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/be-vietnam-pro-bolditalic.woff2', weight: '700', style: 'italic' },
  ],
  variable: '--font-learning',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  fallback: ['Arial', 'sans-serif'],
});

export const metadata: Metadata = {
  title: 'AI Công Vụ | Học để làm',
  description: 'Đào tạo AI với dữ liệu giả lập',
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { viewportFit: 'cover' };

const codes = lessons.map(lesson => lesson.title.split(' — ')[0]);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="vi" className={learningFont.variable}><body>
    <a className="skip btn" href="#main">Đến nội dung chính</a>
    <header className="site-header"><div className="shell nav">
      <Link className="brand" href="/"><span className="brand-icon"><Icon name="book" size={20} /></span>AI Công Vụ</Link>
      <ThemeToggle />
      <Navigation />
    </div></header>
    <PlatformProvider><ProgressProvider codes={codes}>
      <main className="shell" id="main" tabIndex={-1}>
        <aside className="notice"><span className="beta">V1.1 Beta</span><span>Bản thử nghiệm đào tạo. Chỉ dùng dữ liệu giả lập. Chưa duyệt chuyên môn, không dùng để ban hành.</span></aside>
        {children}
      </main>
    </ProgressProvider></PlatformProvider>
    <footer><div className="shell"><strong>AI Công Vụ</strong><p>Không phải cổng thông tin cơ quan nhà nước. AI hỗ trợ, con người kiểm tra.</p></div></footer>
  </body></html>;
}
