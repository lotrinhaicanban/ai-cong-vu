'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from './icon';

const links: { path: string; label: string; short?: string; icon: IconName }[] = [
  { path: '/learn', label: 'Giáo trình', icon: 'book' },
  { path: '/ung-dung', label: 'Thư viện ứng dụng', short: 'Ứng dụng', icon: 'scan' },
  { path: '/skills', label: 'AI Skills', icon: 'layers' },
  { path: '/lab', label: 'Thực hành', icon: 'lab' },
  { path: '/resources', label: 'Văn thư', icon: 'file' },
  { path: '/safety', label: 'An toàn', icon: 'shield' },
];

export function Navigation() {
  const pathname = usePathname();
  return <nav aria-label="Điều hướng chính" className="primary-nav">{links.map(({ path, label, short, icon }) => {
    const exact = pathname === path || pathname === path + '/';
    const active = exact || pathname.startsWith(path + '/');
    return <Link prefetch={false} key={path} href={path} aria-label={label} aria-current={exact ? 'page' : active ? 'location' : undefined}>
      <Icon name={icon} size={19} />
      <span className={short ? 'nav-long' : undefined}>{label}</span>
      {short && <span className="nav-short">{short}</span>}
    </Link>;
  })}</nav>;
}
