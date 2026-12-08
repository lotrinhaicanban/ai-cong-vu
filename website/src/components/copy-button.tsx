"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export function CopyButton({ text, label = "Sao chép Prompt" }: { text: string; label?: string }) {
  const [status, setStatus] = useState("");
  return (
    <div className="copy-control">
      <button type="button" className="button secondary" onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setStatus("Đã sao chép.");
        } catch {
          setStatus("Hãy chọn văn bản rồi dùng Ctrl+C hoặc ⌘C để sao chép.");
        }
      }}>
        <Copy size={17} aria-hidden /> {label}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
