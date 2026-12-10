'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Icon } from './icon';

const key = 'ai-cong-vu:completed-lessons';
const Context = createContext<{ completed: string[]; total: number; toggle: (id: string) => void }>({ completed: [], total: 0, toggle: () => {} });

export function ProgressProvider({ codes, children }: { codes: string[]; children: React.ReactNode }) {
  const [completed, setCompleted] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (Array.isArray(saved)) setCompleted(codes.filter(code => saved.includes(code)));
    } catch {
      // Reading still works when storage is unavailable.
    }
  }, [codes]);

  function toggle(id: string) {
    if (!codes.includes(id)) return;
    const next = completed.includes(id) ? completed.filter(code => code !== id) : [...completed, id];
    setCompleted(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* session only */ }
  }

  return <Context.Provider value={{ completed, total: codes.length, toggle }}>{children}</Context.Provider>;
}

export function ProgressBar() {
  const { completed, total } = useContext(Context);
  return <div className="progress"><div><strong>Tiến độ học tập</strong><span>{completed.length}/{total} bài hoàn thành</span></div><progress value={completed.length} max={total || 1} aria-label="Tiến độ học tập" /></div>;
}

export function LessonDone({ code }: { code: string }) {
  const { completed, toggle } = useContext(Context);
  const done = completed.includes(code);
  return <button className="btn" type="button" aria-pressed={done} onClick={() => toggle(code)}><Icon name="check" size={18} />{done ? 'Đã hoàn thành' : 'Đánh dấu đã hoàn thành'}</button>;
}

export function LessonStatus({ code }: { code: string }) {
  return useContext(Context).completed.includes(code) ? <span className="done-pill"><Icon name="check" size={15} /> Đã học</span> : null;
}
