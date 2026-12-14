'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Copy from './copy';

export const platforms = [
  { id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', tip: 'Mở cuộc trò chuyện mới, dán yêu cầu và rà lại trước khi gửi.' },
  { id: 'claude', name: 'Claude', url: 'https://claude.ai/', tip: 'Bắt đầu chat mới. Dán hướng dẫn và dữ liệu giả lập trong cùng một tin nhắn.' },
  { id: 'gemini', name: 'Gemini', url: 'https://gemini.google.com/app', tip: 'Chọn cuộc trò chuyện mới, dán văn bản và kiểm tra đúng nguồn trước khi gửi.' }
] as const;

type Platform = typeof platforms[number];
const key = 'ai-cong-vu:platform';
const Selection = createContext<{ current: Platform; choose: (p: Platform) => void; blocked: boolean } | null>(null);

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Platform>(platforms[0]);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    try {
      const id = localStorage.getItem(key);
      const saved = platforms.find(p => p.id === id);
      if (saved) setCurrent(saved);
    } catch { setBlocked(true); }
  }, []);
  function choose(p: Platform) {
    setCurrent(p);
    try { localStorage.setItem(key, p.id); }
    catch { setBlocked(true); }
  }
  return <Selection.Provider value={{ current, choose, blocked }}>{children}</Selection.Provider>;
}

export function usePlatform() {
  const value = useContext(Selection);
  if (!value) throw new Error('PlatformProvider missing');
  return value.current;
}

export function PlatformPicker() {
  const { current, choose, blocked } = useContext(Selection)!;
  return <div className="platform-picker">
    <strong>Chọn AI</strong>
    <div role="group" aria-label="Nền tảng AI">
      {platforms.map(p => <button type="button" key={p.id} aria-pressed={p === current}
        onClick={() => choose(p)}>{p.name}</button>)}
    </div>
    {blocked && <small role="status">Không lưu được lựa chọn. Bạn vẫn có thể dùng AI đã chọn trong phiên này.</small>}
  </div>;
}

export function OpenPlatform() {
  const current = usePlatform();
  return <a data-platform={current.id} className="btn secondary" href={current.url}
    target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">Mở {current.name} ↗</a>;
}

export function Advice() {
  const current = usePlatform();
  return <p>{current.tip} Trang này không tự gửi dữ liệu.</p>;
}

export function skillText(original: string, provider: Platform) {
  if (provider.id === 'chatgpt') return original;
  const start = original.indexOf('## Hướng dẫn tự chứa');
  const end = original.indexOf('## Sau khi nhận');
  if (start < 0 || end <= start) throw new Error('Thiếu khối hướng dẫn Skill');
  return original.slice(start, end).trim();
}

export function SkillPrompt({ original }: { original: string }) {
  const provider = usePlatform();
  const text = skillText(original, provider);
  return <section className="reading-card practice">
    <h2>Thực hành với {provider.name}</h2>
    <Advice />
    <p>Chỉ điền dữ liệu giả lập đã xác nhận quyền. Các hướng dẫn gốc có thể nhắc tới ChatGPT.</p>
    <div className="actions">
      <Copy key={provider.id} value={text} label={provider.id === 'chatgpt' ? 'Sao chép quickstart nguyên văn' : 'Sao chép hướng dẫn và phiếu nhập'} />
      <OpenPlatform />
    </div>
    <details><summary>Xem prompt nguyên văn</summary><pre>{text}</pre></details>
  </section>;
}
