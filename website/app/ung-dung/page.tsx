import { PlatformPicker } from '../../components/platform';
import { catalog } from './catalog';
import Library from './library';

export const metadata = { title: 'Thư viện ứng dụng | AI Công Vụ' };

export default function WorkLibrary() {
  return <>
    <header className="page-heading">
      <h1>Thư viện ứng dụng</h1>
      <p>30 tình huống giả lập · 5 nhóm công việc. Chọn việc cần làm để xem mẫu và tự kiểm tra.</p>
    </header>
    <PlatformPicker />
    <Library items={catalog} />
  </>;
}
