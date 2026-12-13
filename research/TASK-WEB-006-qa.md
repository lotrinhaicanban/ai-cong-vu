# TASK-WEB-006 — Phòng thực hành Beta, 13/12/2026

Nền production 972b671. Giữ thiết kế WEB-005D, chưa nghiệm thu thẩm mỹ. Dữ liệu và hướng dẫn lấy từ [bài học](../website/content/lessons.json), [quickstart](../website/content/skills.json) và [29 nguồn](../website/content/allowlist.json). Không dùng bộ kiểm thử nội bộ.

## Ma trận theo nhiệm vụ

Mỗi bài B01–B08 dùng trực tiếp prompt và dữ liệu cùng mã. Luyện Skill là lựa chọn riêng. Bảng dưới chỉ cho phép ghép đúng phần việc nêu trong ô, dấu — là không mở cặp đó.

| Skill | B01 | B02 | B03 | B04 | B05 | B06 | B07 | B08 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SK01 v0.2 | — | — | Nội dung công văn đề nghị | — | — | — | — | — |
| SK02 v0.1 | — | Rà kỳ, tổ, chỉ tiêu và điều kiện lập báo cáo | — | — | Hỏi bổ sung trước khi lập | — | — | — |
| SK03 v0.1 | — | — | — | — | — | — | Tóm tắt hai đoạn riêng | — |
| SK04 v0.1 | — | — | — | Bản chép OCR, trích bảng và đối chiếu | — | — | — | — |
| SK05 v0.1 | — | — | — | — | — | — | — | — |

- B01 là lời nhắc họp. B06 là đối chiếu quy tắc hư cấu. B08 kết hợp ba đầu ra, không giao trọn cho một Skill.
- B02 có bối cảnh trong prompt bài. B05 thiếu đơn vị báo cáo. Không suy diễn đầu vào bắt buộc hoặc hứa tạo báo cáo. B07 dùng SK03 cho phần tóm tắt, không thay bài học tái sử dụng hướng dẫn.
- B03/B05 cung cấp dữ kiện, chưa có văn bản độc lập để kiểm tra thể thức. SK05 chỉ dẫn về hướng dẫn gốc. SK04 dùng phiên bản web, không thay bằng nhánh FIX03.
- Mã URL lesson=B01…B08, skill=SK01…SK05. Chỉ có mã Skill thì chọn cặp đầu trong ma trận hoặc báo giới hạn. Sai, lặp, thừa tham số hoặc ghép ngoài danh sách thì yêu cầu chọn lại. Đổi nhiệm vụ xóa tự kiểm và xác nhận quyền trên trang.

## QA cục bộ

- Node 22.24.0, npm ci (cảnh báo ESLint 9 hết hỗ trợ), lint, typecheck, content:verify-sources và build tĩnh thành công. Checkout Windows CRLF ban đầu sai hash SVG, dùng byte LF từ git archive và xác minh lại, không sửa hash. 8 bài, 8 bài tập, 8 bộ dữ liệu và 5 quickstart giữ nguyên.
- Chromium 159, 19 trang × 320/360/390/430/768/1440 px × sáng/tối = 228 lượt. Không tràn ngang. 38 lượt axe tại 390 px và 2 lượt mở SK01 ở 390 tối, 1440 sáng không ghi nhận vi phạm trong nhóm WCAG 2.0/2.1 A/AA đã chạy. Điều hướng, bàn phím, reduced motion, B01, tiến độ, sáng/tối, 23 lần copy và bốn HTTP 404 được kiểm tra.
- [Kiểm thử riêng](../website/scripts/lab-qa.mjs) dùng Playwright bên ngoài dự án qua NODE_PATH. Từ website chạy node scripts/lab-qa.mjs http://127.0.0.1:3216 với máy chủ phục vụ out. Đã kiểm 5 cặp mở, 35 cặp từ chối, 7 URL sai khác, 13 đường vào từ bài và Skill, 26 clipboard so với snapshot sau chuẩn hóa CRLF, hai lỗi từ chối clipboard, đổi nhiệm vụ, Space, làm lại, mở cả hai khung ở 12 cấu hình. Không phát hiện yêu cầu khác origin hoặc khóa localStorage mới trong luồng này.
- Quét 66 tệp HTML/JS/TXT/JSON trong out. Cụm “đáp án riêng” ở B02–B08 thuộc thông báo quản lý ngoài website. Không thấy đường dẫn đáp án, fixture hoặc ghi chú giảng viên trong phép quét. Đã rà diff nội dung công khai.
- Không thử thiết bị thật, trình đọc màn hình, ChatGPT Free hoặc Excel. Không thay đổi trạng thái Skill, 7/44 SK01 hoặc TASK-006. Tự kiểm không chứng nhận năng lực. Kết quả triển khai theo dõi riêng trên PR.

## Học thử trước WEB-007

Vào B03, mở Phòng thực hành để thử prompt bài. Chọn SK01 · B03 để luyện phiếu nhập. Đọc nguồn và xác nhận quyền. Mở chat mới, dán prompt trước rồi dữ liệu vào phiếu, điền quyền và các mục theo nguồn. Giữ trường chưa có ở trạng thái thiếu. Tự kiểm tra trước khi gửi. So dự thảo với nguồn, rà từng mục ở bước 4 và thử làm lại. Ghi nhận bước khó, thông tin AI tự thêm hoặc bỏ sót và trải nghiệm điện thoại. Chỉ chia sẻ phản hồi đã loại thông tin tài khoản.
