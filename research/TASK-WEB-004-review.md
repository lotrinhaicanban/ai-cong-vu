# WEB-004 — Rà soát ổn định Beta

Ngày 10/12/2026. [Draft PR #4](https://github.com/lotrinhaicanban/ai-cong-vu/pull/4), base production. Head trước rà soát là 60ce33a5cd5cf969fe0771ab13acc5f725e1301c, base production là ceff48071959dcd86bfdc06b3c3249c7aba2009b. PR mở, ở trạng thái draft, có 21 tệp trong diff trước rà soát.

## Quyết định giao diện

Giữ hệ màu navy/xanh ngọc, hệ chữ và bố cục thẻ hiện có. Trên mobile, bản trước đặt nút sáng/tối ở hàng thương hiệu nhưng thứ tự Tab tới nút sau toàn bộ liên kết điều hướng. Bản rà soát đặt điều khiển cùng nhóm điều hướng theo thứ tự hiển thị. Liên kết bỏ qua điều hướng đưa focus rõ ràng đến vùng nội dung chính. Giữ nguyên cấu hình Next.js static export và Vercel, nhãn Beta, cảnh báo dữ liệu, trạng thái Skill draft và snapshot.

## QA trên bản xuất tĩnh

| Hạng mục | Bằng chứng |
| --- | --- |
| Build | Node 22.24.0, npm ci, lint, typecheck, content:verify-sources, content:check và Next.js 15.5.29 static build đều hoàn tất. |
| Viewport/màu | Chromium kiểm 19 trang × 1440/768/390 px × sáng/tối (114 tổ hợp), mỗi trang có một H1 và nhãn Beta, không tràn ngang toàn trang. Kiểm nhãn draft trên các trang chi tiết Skill. |
| Nội dung | Tái tạo snapshot từ đúng 29 Git blob, đối chiếu phần văn bản hiển thị của 8 bài, 8 bài tập, 5 Skill với bản xuất trước WEB-004. Giữ byte 8 bộ dữ liệu giả lập và 5 quickstart. |
| Tương tác | 23 phép thử sao chép khớp nội dung, mô phỏng clipboard từ chối quyền và kiểm thông báo/hướng dẫn sao chép tay. Thử chọn dữ liệu/Skill, checklist, mục lục, accordion, chuyển bài trước/sau, lưu/bỏ hoàn thành qua tải lại, đổi sáng/tối và reduced motion. Kho cục bộ chỉ chứa mã bài hoàn thành. |
| Bàn phím và tương phản | Kiểm Tab, focus, bỏ qua điều hướng, Enter ở mục lục/accordion và Space cho checklist. axe-core kiểm 19 trang ở 390 px trong cả hai chế độ, không báo vi phạm trong tập quy tắc tự động WCAG 2 A/AA và 2.1 A/AA đã chạy. |
| HTTP và dữ liệu | Bốn đường dẫn sai trả HTTP 404 và hiển thị trang lỗi, gồm một đường dẫn đáp án nội bộ. Quét bản xuất theo dấu hiệu đáp án, tài liệu đánh giá, ghi chú giảng viên, sổ kết quả và fixture kiểm thử, không tìm thấy. Kiểm request trong kịch bản trình duyệt là GET đến máy chủ bản xuất cục bộ. |

Ảnh desktop (trang chủ sáng/tối, B01, SK01, phòng thực hành) và mobile (trang chủ, B01, phòng thực hành) chụp từ bản xuất tĩnh và bàn giao riêng.

## Vercel, giới hạn và cổng duyệt

URL công khai trả HTTP 200 cho trang chủ và giáo trình, HTTP 404 cho route không tồn tại. Dashboard Vercel yêu cầu đăng nhập trong phiên kiểm tra, nên chưa xác minh được commit đang phục vụ, lịch sử triển khai hoặc bảo vệ Preview. Không triển khai Preview hoặc production trong nhiệm vụ này.

QA chạy trong Chromium trên máy tính, mô phỏng kích thước tablet và điện thoại. Cần duyệt giao diện cùng người dùng mục tiêu, thử thiết bị thật/trình đọc màn hình nếu cần nghiệm thu khả năng tiếp cận, xác nhận quyền công bố và duyệt chuyên môn. Lộ trình WEB-005–WEB-010 đã duyệt; chi tiết WEB-005, bài mẫu và phê duyệt phát hành đi qua các bước riêng. TASK-006 vẫn mở, kết quả 7/44 SK01 và lịch sử Skill bảo lưu.
