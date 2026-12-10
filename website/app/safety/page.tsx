import { PageHeading } from '../../components/catalog';
import { Icon } from '../../components/icon';

const topics = [
  [
    "Trước khi gửi",
    "Chỉ dùng dữ liệu giả lập hoặc công khai được phép. Không đưa hồ sơ thật, dữ liệu cá nhân, tài liệu nội bộ, bí mật nhà nước, mật khẩu hoặc OTP vào AI công cộng. Nếu chưa rõ quyền, dừng. Tắt huấn luyện không thay thế phê duyệt."
  ],
  [
    "Sau khi nhận",
    "Đối chiếu từng dữ kiện với nguồn, tính lại số liệu, kiểm tra căn cứ, hiệu lực và phạm vi. Không tự ký, đóng dấu hoặc phát hành. Giữ bản gốc khi số hóa."
  ],
  [
    "Nếu gửi nhầm",
    "Dừng xử lý, không gửi thêm hoặc sao chép dữ liệu vào báo cáo sự cố. Báo đầu mối theo quy trình đơn vị. Không giả định xóa chat là thu hồi hoàn toàn."
  ],
  [
    "Giới hạn website",
    "Không tài khoản, không API, không lưu prompt, không gửi AI tự động. Prompt không phải hàng rào kỹ thuật. Đây là bản nháp đào tạo."
  ]
];

export default function Safety() {
  return <><PageHeading title="An toàn AI" /><div className="lab-grid">{topics.map(([title, body]) => <section className="reading-card" key={title}><h2><span className="icon-tile"><Icon name="shield" /></span>{title}</h2><p>{body}</p></section>)}</div></>;
}
