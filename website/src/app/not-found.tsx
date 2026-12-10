import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell section page-heading">
      <h1>Không tìm thấy trang</h1>
      <p>Kiểm tra lại địa chỉ hoặc quay về trang chủ để tiếp tục.</p>
      <Link className="button solid" href="/">Về trang chủ</Link>
    </div>
  );
}
