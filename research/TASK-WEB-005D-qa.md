# TASK-WEB-005D — QA typography và giao diện

Nền production c9b1b9618ee3c5c8798a5e2eec311c177eb0b21f. [Hệ thống thiết kế](../DESIGN.md) · [Nghiên cứu và giấy phép](TASK-WEB-005D-research.md).

## P0 dấu tiếng Việt

Chromium CSS.getPlatformFontsForNode ghi tiêu đề trang chủ cũ dùng Georgia Bold (24 glyph) và Times New Roman Bold (4 glyph), dù textContent đã NFC. Tương tự /learn dùng 19 + 1 và B01 14 + 1. Tiêu đề trang chủ có letter-spacing −3,36 px và line-height 69,888 px ở 1440. Chuyển sang một font đầy đủ và khoảng chữ normal. Từ ảnh trước/sau, khác biệt nằm ở fallback và quy cách đặt chữ; không xác nhận các nền tảng khác cho bản cũ chỉ từ một ảnh.

Sau sửa, DevTools xác nhận ba H1 đều render BeVietnamPro-Bold là font custom. Bộ mẫu gồm cả bảy câu yêu cầu, chữ hoa/thường và hai dạng NFC/NFD. Mỗi mẫu được kiểm font thực tế qua CDP; font WOFF2 tải thành công. FontTools đối chiếu 154 code point cần cho tiếng Việt NFC/NFD trên cả sáu face, có đ/Đ và dấu tổ hợp; cmap của mỗi face có 459 mục, giữ bảng shaping. Firefox và WebKit tải font và chụp mẫu; các engine đó không dùng được API CDP Chromium để quy từng glyph.

CDP rà thêm 432 nút văn bản ở cả 19 trang, mở các mục thu gọn để kiểm prompt, dữ liệu và bảng. Tất cả nút được kiểm có Be Vietnam Pro. Mười ký hiệu mũi tên U+2192 ở hai đoạn B01/B08 dùng Arial vì font gốc không có ký hiệu này; bộ mẫu tiếng Việt NFC/NFD không cần fallback.

Allowlist, lessons.json và skills.json hash khớp base; cả ba đều NFC. Không chuẩn hóa lại source, snapshot hoặc văn bản sao chép.

## Visual QA

- Chụp trước/sau trang chủ, /learn, B01 ở 320/360/390/430/768/1440 px sáng/tối. Ảnh phóng lớn bộ mẫu và JSON CDP trong gói bàn giao. Concept đã dựng HTML/CSS ở cả desktop/mobile.
- Chọn A sau so sánh: hero vector gọn thể hiện tài liệu số, nội dung bài lớn vừa đủ, danh sách bài dùng biểu tượng chủ đề. Sau ảnh render đầu, giảm cỡ tiêu đề desktop và giữ “phát triển” cùng một cụm. B01 giữ năm bước và chuyển chế độ, dùng bảng màu và khoảng chữ mới.
- Contrast theo cặp màu: primary #176BEB và trắng 4,84:1; link #1556BD trên #E9F2FF 6,01:1; accent tối #AACCFF trên #17263B 9,29:1; viền điều khiển #6D829E trên trắng 3,93:1.
- Node 22.24.0 npm ci, lint, typecheck, snapshot 29 nguồn, static build. Chromium 228 lượt hiển thị trên 19 trang ở sáu chiều rộng × hai màu; 38 lượt axe-core tại 390 px theo các rule đã chọn, kiểm footer và vùng chạm điều hướng.
- Kiểm focus, reduced motion, tiến độ, chế độ B01, 23 phép sao chép khớp nguyên văn, lỗi clipboard và 4 HTTP 404. Kiểm render menu/nút/prompt/khu vực nội dung hiển thị tại các trang mẫu bằng CDP, đối chiếu font source và tình trạng tải. Quét dấu hiệu đáp án, hồ sơ đánh giá, ghi chú giảng viên hoặc fixture trong bản xuất.
- QA đa trình duyệt dùng bản desktop tự động, viewport mô phỏng. Chưa nghiệm thu trên iOS/Android vật lý hoặc với trình đọc màn hình. Điểm thẩm mỹ chờ chủ dự án đánh giá. Xác minh Vercel trên URL công khai ghi tại PR phát hành.
