# WEB-005 — QA và học thử B01

Ngày 10/12/2026. Nền tảng đã duyệt: WEB-004-REVIEW tại 6dca2272f69909cfe52cc367469cfbff75d3d909. Tách Draft PR WEB-005 dựa trên nhánh WEB-004 để diff riêng. Bản này dùng thử B01; chờ người học và chủ dự án đánh giá trước khi áp dụng khung cho B02–B08.

## Thiết kế và giới hạn

- Tổng quan /learn hiển thị 8 bài, mục tiêu một câu, thời lượng và trạng thái từng bài. Nút chính bắt đầu ở B01, tiếp tục từ bài chưa hoàn thành đầu tiên hoặc dẫn đến danh sách để ôn lại.
- Tiến độ chỉ lưu mã bài hoàn thành. Khi lưu trữ bị chặn, trang hiện thông báo và dùng bộ nhớ trong phiên điều hướng hiện tại. Tải lại khi cả đọc và ghi bị chặn sẽ trở về 0/8. Tự kiểm không tự đánh dấu hoàn thành.
- B01 dùng 27 phút lý thuyết và 63 phút thực hành trong buổi 90 phút. Chia ý nhỏ, để cảnh báo dữ liệu và kiểm nguồn ở trước thao tác gửi, dùng lại ví dụ, prompt, dữ liệu và bài tập đã có trong snapshot. Phần đọc thêm thu gọn. B01 đứng đầu nên nút lùi về tổng quan; nút tiếp theo mở B02.
- Giữ 19 URL, static export và thiết kế navy/xanh ngọc WEB-004. Tắt Git auto-deploy trong cấu hình nhánh WEB-005. Không triển khai Vercel trong nhiệm vụ này.

## Kiểm tra đã chạy

| Hạng mục | Kết quả kỹ thuật |
| --- | --- |
| Pipeline | Node.js 22.24.0: npm ci, lint, typecheck, content:verify-sources và Next.js 15.5.29 static build hoàn tất. |
| Snapshot | 29 nguồn khớp allowlist. Ba tệp snapshot/allowlist giữ nguyên byte. Đối chiếu mục tiêu, ví dụ, yêu cầu và gợi ý B01 với bản WEB-004, rà cảnh báo và tiêu chí giao việc/sửa lỗi. Nội dung hiển thị B02–B08 và SK01–SK05 khớp bản nền. |
| Responsive | Chromium 159.0.8154.6: 19 trang × 390/768/1440 px × sáng/tối, 114 lượt hiển thị. Không tràn ngang toàn trang; vẫn có cảnh báo Beta và nhãn draft của Skill. |
| Tiến độ | Kiểm 0/8, 8/8, B01 rồi B03, bỏ hoàn thành, tải lại, mã trùng/lạ, bản ghi lỗi, chặn đọc/ghi và chỉ chặn ghi. Kiểm bộ nhớ trong phiên qua điều hướng và hành vi sau tải lại khi lưu bị chặn. |
| Tương tác | 23 lần sao chép khớp nguyên văn (prompt/dữ liệu, 5 quickstart và lab). Mô phỏng lỗi clipboard; xác nhận thông báo và nội dung để sao chép tay. Thử Enter với CTA, mục lục và accordion, Space với checklist, bài trước/sau, đổi sáng/tối, prefers-reduced-motion và 4 HTTP 404. |
| Tiếp cận và dữ liệu | axe-core rà 38 trường hợp (19 trang tại 390 px, sáng và tối) theo tập quy tắc WCAG A/AA đã chọn, không báo vi phạm. Quét bản xuất theo dấu hiệu đáp án, phiếu chấm, giáo án và fixture nội bộ; không tìm thấy. Các request của kịch bản chính chỉ là GET đến máy chủ cục bộ. |

Ảnh tổng quan và B01 có cả desktop/mobile và sáng/tối, chụp từ bản xuất tĩnh. QA dùng Chromium máy tính với viewport mô phỏng. Chưa kiểm thiết bị thật, trình đọc màn hình, dạy thử hoặc chuyên môn. TASK-006, core Skill, dữ liệu kiểm thử và mốc 7/44 SK01 giữ nguyên.

## Học thử B01

Chạy bằng Node.js 22 từ thư mục website trên nhánh WEB-005: npm ci rồi npm run dev. Mở /learn trên địa chỉ localhost do terminal báo. Có thể dùng cửa sổ hoặc hồ sơ trình duyệt riêng để bắt đầu với tiến độ rỗng.

1. Mở /learn, kiểm tra 0/8 và chọn **Bắt đầu học**. Ở B01, mở **Mục lục bài B01** và tìm mục tiêu, quy tắc dữ liệu, ví dụ và bài tập.
2. Đọc cảnh báo rồi sao chép prompt và dữ liệu B01 giả lập. Nếu được phép dùng ChatGPT, tự mở chat mới và kiểm lại toàn bộ nội dung trước khi gửi. Nếu dùng bản in, ghi rõ thao tác trực tiếp chưa được quan sát.
3. Viết và sửa bản nháp nhắc họp. Đối chiếu năm nhóm thông tin, trạng thái dự thảo và thông tin chủ trì còn thiếu. Dùng checklist để tự kiểm; ghi bước nào khó hiểu hoặc cần hướng dẫn.
4. Đánh dấu hoàn thành, quay về tổng quan và tải lại. Xác nhận 1/8 và **Tiếp tục học** dẫn đến B02. Dùng nút đánh dấu lần nữa nếu muốn hoàn tác kết quả học thử.
5. Ghi thời gian, mức hỗ trợ, lỗi quan sát và điểm cần sửa. Chủ dự án duyệt tiếp khung B01 trước khi nhóm áp dụng cho B02–B08. Phát hành là quyết định riêng.
