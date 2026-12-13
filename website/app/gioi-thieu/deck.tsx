'use client';

import { useEffect, useRef } from 'react';
import styles from './showcase.module.css';

export default function Deck({ html }: { html: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  // A cached document can finish loading before React attaches the load handler.
  useEffect(() => {
    frame.current?.contentWindow?.focus();
  }, []);

  return <iframe
    ref={frame}
    className={styles.deck}
    title="Giới thiệu khóa học AI Công Vụ · 16 slide"
    srcDoc={html}
    allowFullScreen
    onLoad={event => event.currentTarget.contentWindow?.focus()}
  />;
}
