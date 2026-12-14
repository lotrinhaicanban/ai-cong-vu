# TASK-WEB-009G-FIX01 · Điều kiện phân phối Beta

14/12/2026 · Draft. Thay phạm vi 15 tệp của [báo cáo trước](TASK-WEB-009G-qa.md). Giữ số liệu 7/44 và 5/36. SK04 FIX03 NOT RUN, không đưa lên website. Không thay nguồn giáo trình, Skill, snapshot hay lịch sử.

## Phạm vi mới

- SK01/02/03/05 có ZIP, TXT và MD. SK04 chỉ có [phiếu MD](../website/public/toolkit/sk04-form.md). Đã bỏ sk04.zip và sk04-prompt.txt khỏi public, bộ sinh và bảng SHA-256. Không cấp phép mở lại tự động.
- Trang SK04 chỉ có hướng dẫn an toàn, biểu mẫu và liên kết tự đối chiếu. Không dựng mục lục, quickstart, accordion chứa prompt hoặc nút sao chép. Thư viện ghi rõ hình thức luyện.
- Snapshot gốc vẫn có quickstart. Tạo nhiệm vụ trên máy chủ khi xuất tĩnh, chỉ truyền trường cần dùng và prompt null cho SK04. Không dùng prompt bài học thay thế trong phiên Skill. Xác nhận quyền chỉ mở biểu mẫu và checklist. B04 riêng giữ nguyên prompt học tập. Chuyển nhiệm vụ phải đặt lại quyền.
- Phạm vi khóa là bản dựng website. Không xóa blob cũ khỏi lịch sử Git. Không sử dụng TSV trong Excel hoặc dữ liệu thật.

## QA trên mã PR #20

npm ci, lint, typecheck, content:verify-sources 29 nguồn, build Next static và postbuild. Kiểm 82 tệp xuất gồm HTML, JS, payload trang, không phát hiện dấu hiệu quickstart SK04 hoặc tên tệp bị khóa theo bộ kiểm. Chạy lại training.py với skills-ref, bốn ZIP hợp lệ, kiểm 24 thành viên không chứa SK04 hoặc dữ liệu kiểm thử. Trên bản sao tạm, thêm từng tệp bị khóa hoặc đổi byte MD đều làm content:check dừng.

Playwright trên máy chủ cục bộ trả HTTP 404 tại /toolkit/sk04.zip và /toolkit/sk04-prompt.txt, HTTP 200 cho MD. Tải bằng Enter và đối chiếu 13/13 SHA-256. Kiểm 40 cặp, 7 truy vấn sai, đường trực tiếp và chuyển SK04 ↔ B04. Lần đầu bài thử đọc checkbox trước khi giao diện đổi nhiệm vụ. Đã chờ đúng nhãn rồi kiểm lại quyền và nút sao chép, giữ nguyên yêu cầu reset. Kiểm 8 bài, 40 bước, 9 ứng dụng và 26 đích, không thay nội dung Premium.

## Bàn giao

Chạy lại [hướng dẫn](../website/README.md) khi thay mã hoặc phiên bản. Nếu xuất hiện nội dung bị khóa, dừng phát hành và kiểm tra cả chunk trình duyệt lẫn bộ sinh. Chỉ mở lại sau duyệt riêng. Không chạy Free, Excel thủ công hoặc nghiệm thu. Chưa xác minh máy chủ Vercel vì chưa phát hành.
