import Link from 'next/link';
import { Suspense } from 'react';

export const metadata = {title:'Workspace thực hành | AI Công Vụ',robots:{index:false,follow:false}};

export default async function WorkspacePage() {
  if (process.env.NEXT_PUBLIC_AICV_WORKSPACE_PILOT !== '1') return <>
    <Link className="back" href="/lab/">← Phòng thực hành</Link>
    <header className="page-heading"><h1>Workspace thực hành</h1><p>Chưa mở cho học viên. Bạn có thể tiếp tục với các bài thực hành hiện hành.</p></header>
    <Link className="btn" href="/lab/">Về phòng thực hành</Link>
  </>;
  const { default: WorkspaceClient } = await import('aicv-workspace-entry');
  return <>
    <Link className="back" href="/lab/">← Phòng thực hành</Link>
    <header className="page-heading"><h1>Workspace thực hành</h1><p>Thực hành công việc cán bộ ngay trên website, bằng dữ liệu giả lập. Không cần cài đặt hoặc tài khoản AI.</p></header>
    <Suspense fallback={<p role="status">Đang mở không gian thực hành…</p>}><WorkspaceClient /></Suspense>
  </>;
}
