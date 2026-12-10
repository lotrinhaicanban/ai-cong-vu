import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "An toàn" };

export default function Safety() {
  return (
    <div className="shell section">
      <header className="page-heading"><h1>Sử dụng AI an toàn</h1><p>Kiểm tra quyền sử dụng dữ liệu trước khi thực hành và đối chiếu kết quả sau khi nhận.</p></header>
      <article className="readable prose">
        <h2>Quy tắc đào tạo V1</h2>
        <ol>
          <li>Chỉ dùng dữ liệu giả lập hoặc tài liệu công khai được phép sử dụng. Dừng khi chưa rõ quyền sử dụng hoặc phân loại dữ liệu.</li>
          <li>Tránh nhập hồ sơ thật, dữ liệu cá nhân, tài liệu nội bộ, bí mật nhà nước, mật khẩu hoặc thông tin xác thực vào dịch vụ AI công cộng.</li>
          <li>AI hỗ trợ tạo dự thảo. Người có trách nhiệm đối chiếu nguồn, số liệu, căn cứ, thẩm quyền và thể thức trước khi dùng. Việc ký, phát hành và quyết định hành chính thuộc người có thẩm quyền.</li>
          <li>Ghi rõ số hiệu, điều khoản, nguồn, ngày kiểm tra, hiệu lực và phạm vi áp dụng của căn cứ. Báo rõ thông tin chưa xác minh.</li>
          <li>Khi số hóa, giữ bản gốc và đối chiếu số, dấu, trang và bảng. Thực hiện lưu trữ theo quy trình được duyệt.</li>
          <li>Nếu gửi nhầm dữ liệu, dừng xử lý và báo đầu mối an toàn thông tin theo quy trình của đơn vị.</li>
        </ol>
        <h2>Quy định pháp luật</h2>
        <p>Những quy tắc trên áp dụng cho lớp V1 và được tóm tắt từ TASK-002 cùng hướng dẫn của dự án. TASK-002 là nghiên cứu sơ bộ, chưa được thẩm định pháp lý. Tra cứu <Link href="/resources#official">nguồn pháp luật chính thức</Link> và quy chế của đơn vị để xác định quy định áp dụng.</p>
      </article>
    </div>
  );
}
