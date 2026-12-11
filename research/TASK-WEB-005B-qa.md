# TASK-WEB-005B — Rà soát trải nghiệm học trực quan

Nền production 5dee7e61f842b97a3ab53a00bef3f6ad620bdf47. Chủ dự án đánh giá WEB-005 20/35, trong đó mobile 2/5. WEB-005B ưu tiên khả năng thao tác và hiểu bài; mục tiêu 4,5/5 và mobile 4/5 chờ người dùng đánh giá lại.

## Đối chiếu trình bày với nguồn

| Khu vực | Thay đổi và nguồn đối chiếu |
| --- | --- |
| Trang chủ | Một CTA theo tiến độ, hình luồng nguồn → AI → người kiểm chứng, số lượng 8 bài/5 Skill và 70% thực hành. Lộ trình ba chặng dựa trên thứ tự B01–B08 của snapshot. |
| Tổng quan | Tái dùng mục tiêu ngắn và logic tiến độ WEB-005; thêm biểu tượng chủ đề và giải thích tiến độ do người học tự đánh dấu. |
| B01 | Tình huống đơn vị A hư cấu dựa trên bài tập B01. Giữ nguyên phần mục tiêu, ví dụ nhắc họp, yêu cầu/gợi ý, prompt và dữ liệu hiển thị từ snapshot đã duyệt. Kiến thức và cảnh báo đặt trước thao tác. Câu hỏi bổ trợ về kiểm chứng nguồn, tách khỏi bài tập và sổ kiểm thử. |
| B02–B08 và Skill | Chỉ nhận giao diện chung; nguồn bài, prompt, dữ liệu, snapshot, core Skill và lịch sử TASK-006 giữ nguyên. |
| Tài nguyên | SVG nguyên bản workflow.svg (1.308 B), roles.svg (701 B), data-rules.svg (612 B). Tổng 2.621 B chưa nén, tự phục vụ, kích thước khai báo để chừa chỗ trước tải. Text cạnh hình diễn giải chức năng, vai trò và quy tắc dữ liệu. |

## Kiểm thử trước phát hành

- Node 22.24.0: npm ci, lint, typecheck, content:verify-sources, static build. Đối chiếu 29 nguồn snapshot. Bản xuất kiểm ba tên SVG và SHA-256; không có các dấu hiệu đáp án, ghi chú giảng viên, đánh giá hoặc fixture nội bộ đã quét.
- Chromium 159.0.8154.6: 19 trang × 320/360/390/430/768/1440 px × sáng/tối, 228 tổ hợp. Không tràn ngang toàn trang. Kiểm vùng chạm thanh dưới tối thiểu 44 × 44 CSS px và footer không bị che khi cuộn hết.
- 38 lượt axe-core ở 390 px sáng/tối theo tập quy tắc WCAG đã chọn, không báo vi phạm. Kiểm Tab/Enter/Space, mục lục, reduced motion, trạng thái sáng/tối, câu hỏi B01 có phản hồi và không ghi tiến độ.
- Kiểm tiến độ 0/8, 1/8, 8/8, reload, tiếp tục đúng bài và hoàn tác. 23 lượt sao chép nguyên văn, mô phỏng clipboard bị từ chối và kiểm phương án sao chép tay; bốn HTTP 404.
- Ảnh trước/sau cho trang chủ, /learn và B01 ở 390 và 1440 px sáng/tối. Kiểm kỹ thuật dùng viewport mô phỏng; chưa đánh giá cảm nhận, iOS/Android vật lý hoặc trình đọc màn hình. Kiểm chứng production được ghi tại PR phát hành sau khi Vercel hoàn tất.

## Trải nghiệm lại

1. Trên điện thoại, mở trang chủ, tìm nút học chính rồi dùng thanh dưới để chuyển giữa giáo trình và thực hành.
2. Vào B01, mở mục lục và đi từ Tình huống đến Kiểm chứng. Thử câu hỏi nhanh, sao chép prompt/dữ liệu giả lập và kiểm lại bản nháp với nguồn.
3. Đánh dấu B01, quay về tổng quan rồi tải lại. Kiểm tiến độ và nút tiếp tục. Thử sáng/tối và ghi điểm theo cùng bảy tiêu chí, kèm thao tác còn vướng.
