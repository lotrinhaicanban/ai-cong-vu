import type { Metadata } from 'next';
import Link from 'next/link';
import './style.css';
export const metadata: Metadata={title:'AI Công Vụ | Học để làm',description:'Đào tạo AI với dữ liệu giả lập',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="vi"><body><header><div className="nav"><Link className="brand" href="/">AI <span>CÔNG VỤ</span></Link><nav aria-label="Điều hướng chính">{[['/learn','Giáo trình'],['/skills','AI Skills'],['/lab','Thực hành'],['/resources','Văn thư'],['/safety','An toàn']].map(([url,label])=><Link key={url} href={url}>{label}</Link>)}</nav></div></header><main><aside className="notice">BETA — BẢN THỬ NGHIỆM ĐÀO TẠO • Chỉ dùng dữ liệu giả lập. Chưa duyệt chuyên môn, không dùng để ban hành.</aside>{children}</main><footer>AI Công Vụ · Không phải cổng thông tin cơ quan nhà nước. AI hỗ trợ, con người kiểm tra.</footer></body></html>}
