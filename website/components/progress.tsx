'use client';

import Link from 'next/link';
import { createContext, useContext, useEffect, useState } from 'react';
import { Icon } from './icon';

const key = 'ai-cong-vu:completed-lessons';
type StorageState = 'loading' | 'available' | 'session';
const Context = createContext<{ completed: string[]; total: number; storage: StorageState; toggle: (id: string) => void; reset: () => void }>({
  completed: [], total: 0, storage: 'loading', toggle: () => {}, reset: () => {},
});

export function ProgressProvider({ codes, children }: { codes: string[]; children: React.ReactNode }) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [storage, setStorage] = useState<StorageState>('loading');

  useEffect(() => {
    let value: string | null;
    try {
      value = localStorage.getItem(key);
      setStorage('available');
    } catch {
      setStorage('session');
      return;
    }
    if (!value) return;
    try {
      const saved: unknown = JSON.parse(value);
      if (Array.isArray(saved)) setCompleted(codes.filter(code => saved.includes(code)));
    } catch {
      // A malformed record is treated as empty progress.
    }
  }, [codes]);

  function toggle(id: string) {
    if (!codes.includes(id)) return;
    save(completed.includes(id) ? completed.filter(code => code !== id) : [...completed, id]);
  }

  function save(next: string[]) {
    setCompleted(next);
    if (storage === 'session') return;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setStorage('session');
    }
  }

  return <Context.Provider value={{ completed, total: codes.length, storage, toggle, reset: () => save([]) }}>{children}</Context.Provider>;
}

export function ProgressBar({ showStorageNotice = false }: { showStorageNotice?: boolean }) {
  const { completed, total, storage } = useContext(Context);
  return <div className="progress">
    <div><strong>Tiến độ học tập</strong><span>{completed.length}/{total} bài hoàn thành</span></div>
    <progress value={completed.length} max={total || 1} aria-label="Tiến độ học tập" />
    {showStorageNotice && <div role="status">{storage === 'session' && <span className="storage-notice">Trình duyệt không lưu được tiến độ. Tiến độ chỉ giữ khi bạn tiếp tục học trong trang đang mở.</span>}</div>}
  </div>;
}

export function LearningAction({ course, reviewHref = '#course-lessons-title' }: { course: { code: string; href: string }[]; reviewHref?: string }) {
  const { completed, storage } = useContext(Context);
  if (storage === 'loading') return <p className="learning-loading">Đang đọc tiến độ học tập…</p>;
  const next = course.find(lesson => !completed.includes(lesson.code));
  if (!next) return <a className="btn" href={reviewHref}>Ôn lại giáo trình <Icon name="arrow" size={18} /></a>;
  return <Link className="btn" href={next.href}>
    {completed.length ? 'Tiếp tục học' : 'Bắt đầu học'}
    <Icon name="arrow" size={18} />
  </Link>;
}

export function LessonDone({ code }: { code: string }) {
  const { completed, storage, toggle } = useContext(Context);
  const done = completed.includes(code);
  return <button className="btn" type="button" aria-pressed={done} disabled={storage === 'loading'} onClick={() => toggle(code)}><Icon name="check" size={18} />{done ? 'Đã hoàn thành' : 'Đánh dấu đã hoàn thành'}</button>;
}

export function LessonStatus({ code, showIncomplete = false }: { code: string; showIncomplete?: boolean }) {
  const { completed, storage } = useContext(Context);
  if (completed.includes(code)) return <span className="done-pill"><Icon name="check" size={15} /> Đã học</span>;
  return showIncomplete && storage !== 'loading' ? <span className="muted">Chưa hoàn thành</span> : null;
}

export function ResetProgress() {
  const { completed, reset } = useContext(Context);
  if (!completed.length) return null;
  return <button className="btn secondary" type="button" onClick={() => {
    if (window.confirm('Xóa các dấu hoàn thành của 8 bài trên trình duyệt này để học lại?')) reset();
  }}>Đặt lại tiến độ</button>;
}
