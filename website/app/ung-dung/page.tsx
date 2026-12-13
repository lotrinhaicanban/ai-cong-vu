import { catalog } from './catalog';
import Library from './library';

export const metadata = { title: 'Thư viện ứng dụng | AI Công Vụ' };

export default function WorkLibrary() {
  return <>
    <header className="page-heading">
      <h1>Thư viện ứng dụng</h1>
      <p>Chọn việc cần làm để học hoặc thực hành. Các Skill là bản nháp.</p>
    </header>
    <Library items={catalog} />
  </>;
}
