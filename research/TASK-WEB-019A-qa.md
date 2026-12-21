# WEB-019A — Bằng chứng kiểm thử ứng viên
21/12/2026 (+07) · so với production `a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2` · bản đề xuất chỉ giáo trình.

## Đo mức tinh giản
Hai bản dựng ghim, Chromium 158, màn hình 390 px sáng. Đi qua 40 trạng thái Học từng phần và đếm các cụm tách bằng khoảng trắng chỉ trong thẻ bài đang hiện, ở trạng thái mặc định (không mở chi tiết). Đây không phải đếm từ ngữ học hay số chữ toàn website.
- 8 bài: **7.375 → 2.899** (giảm khoảng **61%**).
- B01: **1.428 → 402** (giảm khoảng **72%**).
- Tám bài, 40 bước, cùng nội dung, prompt và dữ liệu ghim. Không xóa chi tiết nguồn; dùng nút mở hoặc Xem toàn bài. Bản sau rà trực quan đổi “Bài tiếp theo” thành CTA phụ và dời hướng dẫn dài xuống dưới các thao tác sao chép.

## Cổng kỹ thuật
- Cài dependency từ lockfile, nguồn ghim **29/29**, lint, typecheck và hai static build dùng Node 22.24.0 ở môi trường build; ứng viên xét **80 tệp xuất**, giữ **13 toolkit**. Không có route Workspace, marker engine/bridge/luồng, dữ liệu thử nội bộ hay chữ ký quickstart SK04 trong phạm vi quét. Không thêm dependency.
- `short-course-qa.mjs`: **64/64** lượt render (8 bài × 320/390/768/1440 × sáng/tối), đi đủ năm bước; nút chính trong màn hình đầu, điều hướng bàn phím/tiêu điểm/URL sâu, mục đọc thêm, chế độ toàn bài, không tràn ngang, một smoke zoom CSS 200%, prompt/dữ liệu chính xác, ba URL khóa 404 và không có request ngoài trong ca.
- `course-qa.mjs`: 8 bài/40 bước, mốc và link học/phòng thực hành, tiến độ/đặt lại/hủy/lưu bị chặn. `multi-ai-qa.mjs`: 30 ứng dụng, 29 × 3 thao tác sao chép, cổng quyền, đặt lại, persistence; bộ chọn nền tảng tại Tự làm.
- `beta-qa.mjs`: **252 lượt render / 166 liên kết**, Premium, font Việt, kích thước và 404. Đã kiểm ZIP người duyệt: 105 tệp giải nén khớp byte bản xuất, phục vụ /learn và B01; Workspace và hai URL SK04 trả 404.
- Cả ba kiểm hồi quy còn lại qua: Lab 40 cặp và 7 link/query sai; thư viện 30 thẻ, 26 đích, 13 cổng; 13 tệp toolkit tải bằng bàn phím khớp mã kiểm.
- Hạ tầng QA: bộ legacy ban đầu không tìm Chromium do môi trường trống; chỉ cấu hình đường dẫn Chromium bằng harness local, không nới kiểm thử. Bản cuối chạy lại tất cả ca sau thay đổi bố cục. Không merge, deploy hay mở Preview để kiểm.

## Phần chưa xác nhận
Không thử với người học mới, iPhone/VoiceOver thật, không đánh giá nghiệp vụ, pháp lý hay Office desktop từ cổng này. Word/Excel và khôi phục Workspace thuộc WEB-018, không nằm trong nhánh đề xuất. Việc chủ dự án đã chạy bản thử Windows không phải là bằng chứng vượt các cổng đó. Chưa có quyết định phát hành.
