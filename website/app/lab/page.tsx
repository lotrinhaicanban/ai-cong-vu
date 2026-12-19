import Link from 'next/link';
import { workspacePilot } from '../../lib/workspace/links';
import { Suspense } from 'react';
import { practice, drills, unavailable } from './tasks';
import Workspace from './workspace';

export default function Lab() {
  return <>
    <header className="page-heading"><h1>Phòng thực hành</h1>
      <p>Chọn nhiệm vụ, kiểm tra dữ liệu, thực hành rồi tự đối chiếu. Trang không tự gửi dữ liệu đến nền tảng AI.</p>
    </header>
    {workspacePilot && <p><Link className="btn secondary" href="/workspace/">Thực hành trực tiếp trên website · 3 mẫu thử nghiệm</Link></p>}
    <Suspense fallback={<p>Đang mở nhiệm vụ…</p>}><Workspace practice={practice} drills={drills} unavailable={unavailable.slug} /></Suspense>
  </>;
}
