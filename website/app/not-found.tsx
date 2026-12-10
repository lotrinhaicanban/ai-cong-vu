import Link from 'next/link';
import { PageHeading } from '../components/catalog';

export default function NotFound() {
  return <PageHeading title="Không tìm thấy trang"><p>Kiểm tra lại địa chỉ hoặc mở trang chủ để tiếp tục học.</p><Link className="btn" href="/">Về trang chủ</Link></PageHeading>;
}
