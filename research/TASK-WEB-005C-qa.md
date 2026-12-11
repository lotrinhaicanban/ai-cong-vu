# TASK-WEB-005C — Visual audit và QA

Mốc so sánh production 76d75bccdc5192ae195c011a59e936b262114a34. Chụp trang chủ, tổng quan, B01, Skills và lab ở 390/1440 px. Bản dựng hai concept có cả hai kích thước. [Định hướng được chọn](../DESIGN.md) · [Nguồn nghiên cứu](TASK-WEB-005C-design-research.md).

## Nhận xét và đối chiếu ảnh

| Trang | Bản nền qua ảnh | Điều chỉnh ở bản render |
| --- | --- | --- |
| Trang chủ | Hero navy chiếm nhiều diện tích, hình sơ đồ trừu tượng và dải thẻ lặp | Giữ bố cục hai cột của concept A ở desktop. Ảnh người làm việc làm điểm nhìn, CTA đứng trước ảnh trên mobile. Chuyển số liệu thành dải và các tác vụ thành danh sách phân cách. Giảm cỡ tiêu đề và cân dòng sau khi thấy từ cuối rơi một mình trong ảnh render đầu. |
| Tổng quan | Hero và khung tiến độ lồng nhau khiến bài đầu khó thấy trước khi cuộn | Giữ bố cục khối tiến độ của B, giảm khoảng đệm ở 390 px và dùng hàng học thay thẻ dày viền; phần đầu B01 đã xuất hiện trong khung ảnh 390 px. |
| B01 | Mục lục thu gọn và trình bày cuộn dài; khó tập trung vào một nhiệm vụ | Đặt điều khiển xem gần mục lục. Chỉ hiện dải năm bước khi dùng chế độ từng phần để Tình huống vẫn hiện ở màn đầu 390 px. Kiểm chứng và tự kiểm giữ nguyên trạng thái qua đổi chế độ. |
| Skills | Năm thẻ đồng dạng giúp chọn theo nghiệp vụ nhưng tiêu đề và thẻ dùng cùng nhịp như tổng quan | Kế thừa font, màu và bộ icon chung. Giữ danh mục và nhãn bản nháp ở phạm vi WEB-005C. |
| Lab | Cột chọn Skill và dữ liệu hoạt động, phần hướng dẫn đầu trang chiếm một đoạn dài trên điện thoại | Áp dụng hệ chữ và màu chung, giữ thao tác và vùng chạm. Thiết kế sâu lab thuộc nhiệm vụ sau. |

Phản biện thủ công dựa trên Frontend Design, UI UX Pro Max, rubric Impeccable và checklist Vercel. Ưu tiên hai đường đi: người mới mở bài từ trang chủ trên mobile và người quay lại tìm bài sau ở tổng quan. Cảnh báo, trạng thái tiến độ và nhãn draft được giữ. Các thiết bị vật lý, trình đọc màn hình và cảm nhận thẩm mỹ của chủ dự án còn chờ.

## QA kỹ thuật

- Node 22.24.0: npm ci, lint, typecheck, content:verify-sources và Next.js static build. Kiểm 29 nguồn snapshot, 8 bài và 5 quickstart. Tệp public mới được chốt tên và SHA-256, ảnh có kích thước khai báo. Quét bản xuất theo dấu hiệu đáp án, ghi chú giảng viên, phiếu chấm và fixture.
- Chromium: 228 lượt hiển thị, 19 trang × 320/360/390/430/768/1440 px × sáng/tối. Không tràn ngang toàn trang. Thanh dưới có vùng chạm tối thiểu 44 × 44 và không che chân trang khi cuộn hết. 38 lượt axe-core ở 390 px theo tập quy tắc WCAG đã chọn.
- Kiểm B01 bằng bàn phím, câu hỏi và feedback, chuyển bước và giữ lựa chọn, đổi sang toàn bài. Kiểm trình tự tiến độ 0/8 → 1/8 → tiếp tục B02, tải lại, ôn khi 8/8 và bỏ hoàn thành. 23 lần sao chép nguyên văn, thử clipboard bị chặn, reduced motion và bốn HTTP 404.
- Ảnh đối chiếu và concept bàn giao ngoài nội dung xuất bản. Xác minh triển khai công khai ghi tại PR phát hành. Kết quả kỹ thuật không thay điểm trải nghiệm thực tế.
