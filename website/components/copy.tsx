'use client';

import { useState } from 'react';
import { Icon } from './icon';

export default function Copy({ value, label = 'Sao chép' }: { value: string; label?: string }) {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  return <div className="copy-control">
    <button className="btn" type="button" onClick={async () => {
      try {
        await navigator.clipboard.writeText(value);
        setStatus('success');
      } catch {
        setStatus('error');
      }
    }}><Icon name={status === 'success' ? 'check' : 'copy'} size={17} />{label}</button>
    <span role="status" className={status}>{status === 'success' ? 'Đã sao chép' : status === 'error' ? 'Không sao chép được. Mở phần xem nội dung rồi bôi đen để sao chép thủ công.' : ''}</span>
  </div>;
}
