'use client';

import { useState } from 'react';
import { Icon } from './icon';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>();
  return (
    <button className="theme" type="button" onClick={() => {
      const dark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
      const next = dark ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      setTheme(next);
    }} aria-label="Đổi chế độ sáng tối" title="Đổi chế độ sáng tối">
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
    </button>
  );
}
