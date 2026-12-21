'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const titles = ['Tình huống', 'Hiểu nhanh', 'Xem mẫu', 'Tự làm', 'Kiểm chứng'];
const stepAnchors = ['muc-1', 'muc-2', 'muc-4', 'muc-3', 'review'];
const stepByAnchor: Record<string, number> = {
  'muc-1': 0, 'muc-2': 1, 'muc-4': 2, 'muc-3': 3, prompt: 3, data: 3, exercise: 3, 'muc-5': 3, 'muc-6': 4, 'muc-7': 4, review: 4,
};
const StepContext = createContext({ guided: false, step: 0 });

export function LessonFlow({ children }: { children: ReactNode }) {
  const [guided, setGuided] = useState(true);
  const [step, setStep] = useState(0);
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
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(anchorToReveal);
      if (stepAnchors.includes(anchorToReveal)) target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [anchorToReveal]);

  function select(index: number, move = false) {
    if (window.location.hash) history.replaceState(history.state, '', window.location.pathname + window.location.search);
    setAnchorToReveal(move ? stepAnchors[index] : '');
    setStep(index);
    setGuided(true);
  }

  return <StepContext.Provider value={{ guided, step }}>
    <div className="studio-flow">
      <div className="studio-mode" role="group" aria-label="Cách xem bài">
        <button type="button" aria-pressed={guided} onClick={() => select(step)}>Học từng phần</button>
        <button type="button" aria-pressed={!guided} onClick={() => { setAnchorToReveal(''); setGuided(false); }}>Xem toàn bài</button>
      </div>
      {guided && <ol className="studio-steps" aria-label="Năm bước học">
        {titles.map((title, index) => <li key={title}><button type="button" aria-label={title} aria-current={index === step ? 'step' : undefined} onClick={() => select(index, true)}>
          <span className="studio-step-number" aria-hidden="true">{index + 1}</span><span className="studio-step-title">{title}</span>
        </button></li>)}
      </ol>}
      {guided && <p className="muted" role="status">Bước {step + 1}/5 · {titles[step]}</p>}
    </div>
    {children}
    {guided && <div className="studio-step-pager">
      <button type="button" className="btn secondary" disabled={step === 0} onClick={() => select(step - 1, true)}>Bước trước</button>
      <button type="button" className="btn" disabled={step === titles.length - 1} onClick={() => select(step + 1, true)}>Bước tiếp</button>
    </div>}
  </StepContext.Provider>;
}

export function LessonStep({ index, children }: { index: number; children: ReactNode }) {
  const { guided, step } = useContext(StepContext);
  return <div hidden={guided && step !== index}>{children}</div>;
}


// In the short view, open details only when needed; full view restores source text.
export function LessonReference({ title, children }: { title: string; children: ReactNode }) {
  const { guided } = useContext(StepContext);
  return <details className="accordion lesson-reference" open={!guided}>
    <summary>{title}</summary>
    <div className="accordion-body">{children}</div>
  </details>;
}
