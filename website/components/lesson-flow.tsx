'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

const titles = ['Tình huống', 'Hiểu nhanh', 'Xem mẫu', 'Tự làm', 'Kiểm chứng'];
const stepByAnchor: Record<string, number> = {
  'muc-1': 0, 'muc-2': 1, 'muc-4': 2, 'muc-3': 3, prompt: 3, data: 3, exercise: 3, 'muc-5': 3, 'muc-6': 4, 'muc-7': 4, review: 4,
};
const StepContext = createContext({ guided: false, step: 0 });

export function LessonFlow({ children }: { children: ReactNode }) {
  const [guided, setGuided] = useState(true);
  const [step, setStep] = useState(0);
  const controls = useRef<HTMLDivElement>(null);

  const [anchorToReveal, setAnchorToReveal] = useState('');

  useEffect(() => {
    const followAnchor = () => {
      const anchor = window.location.hash.slice(1);
      if (Object.hasOwn(stepByAnchor, anchor)) setStep(stepByAnchor[anchor]);
      else if (anchor) setGuided(false);
      setAnchorToReveal(anchor);
    };
    followAnchor();
    window.addEventListener('hashchange', followAnchor);
    return () => window.removeEventListener('hashchange', followAnchor);
  }, []);

  useEffect(() => {
    if (!anchorToReveal) return;
    // This effect runs after React has made the requested guided step visible.
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(anchorToReveal);
      if (anchorToReveal === 'muc-3') target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [anchorToReveal]);

  function select(index: number) {
    if (window.location.hash) history.replaceState(history.state, '', window.location.pathname + window.location.search);
    setAnchorToReveal('');
    setStep(index);
    setGuided(true);
  }

  return <StepContext.Provider value={{ guided, step }}>
    <div className="studio-flow" ref={controls}>
      <div className="studio-mode" role="group" aria-label="Cách xem bài">
        <button type="button" aria-pressed={guided} onClick={() => select(step)}>Học từng phần</button>
        <button type="button" aria-pressed={!guided} onClick={() => { setAnchorToReveal(''); setGuided(false); }}>Xem toàn bài</button>
      </div>
      {guided && <ol className="studio-steps" aria-label="Năm bước học">
        {titles.map((title, index) => <li key={title}><button type="button" aria-current={guided && index === step ? 'step' : undefined} onClick={() => select(index)}>
          <span>{index + 1}</span>{title}
        </button></li>)}
      </ol>}
      {guided && <p className="muted" role="status">Bước {step + 1}/5 · {titles[step]}</p>}
    </div>
    {children}
    {guided && <div className="studio-step-pager">
      <button type="button" className="btn secondary" disabled={step === 0} onClick={() => { select(step - 1); controls.current?.querySelector('button')?.focus(); }}>Bước trước</button>
      <button type="button" className="btn" disabled={step === titles.length - 1} onClick={() => { select(step + 1); controls.current?.querySelector('button')?.focus(); }}>Bước tiếp</button>
    </div>}
  </StepContext.Provider>;
}

export function LessonStep({ index, children }: { index: number; children: ReactNode }) {
  const { guided, step } = useContext(StepContext);
  return <div hidden={guided && step !== index}>{children}</div>;
}
