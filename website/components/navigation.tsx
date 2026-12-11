'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from './icon';

const links: { path: string; label: string; icon: IconName }[] = [
  { path: '/learn', label: 'Giáo trình', icon: 'book' },
  { path: '/skills', label: 'AI Skills', icon: 'layers' },
  { path: '/lab', label: 'Thực hành', icon: 'lab' },
  { path: '/resources', label: 'Văn thư', icon: 'file' },
  { path: '/safety', label: 'An toàn', icon: 'shield' },
];

export function Navigation() {
  const pathname = usePathname();
  return <nav aria-label="Điều hướng chính" className="primary-nav">{links.map(({ path, label, icon }) => {
    const exact = pathname === path || pathname === path + '/';
    const active = exact || pathname.startsWith(path + '/');
    return <Link key={path} href={path} aria-current={exact ? 'page' : active ? 'location' : undefined}><Icon name={icon} size={19} /><span>{label}</span></Link>;
  })}</nav>;
}
