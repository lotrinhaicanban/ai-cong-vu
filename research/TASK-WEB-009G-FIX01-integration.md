# TASK-WEB-009G-FIX01 · Cây tích hợp QA

14/12/2026 · Bản kiểm tra nội bộ trên nhánh codex/web-009g-fix01-integration. Chưa cho phép merge hoặc deploy. Mốc production 81dc080ef8311a832d4e1bbbda0f6f7311dbe69b. Giữ 7/44, 5/36, SK04 FIX03 NOT RUN. [Chi tiết khóa SK04](TASK-WEB-009G-FIX01-qa.md) · [Bàn giao](TASK-WEB-010-handover.md) · [Nghiệm thu sau](TASK-WEB-010-acceptance.md).

| PR | HEAD đối chiếu |
|---|---|
| [#16](https://github.com/lotrinhaicanban/ai-cong-vu/pull/16) | 3b47f5e54c9155576c79872a6d2f7714918e43e6 |
| [#17](https://github.com/lotrinhaicanban/ai-cong-vu/pull/17) | 10bbfdd409a84e76874a2c8d93397eb39b30fce5 |
| [#18](https://github.com/lotrinhaicanban/ai-cong-vu/pull/18) | 0b51375fa8b6b450d8cbefed087a8f61cc403388 |
| [#19](https://github.com/lotrinhaicanban/ai-cong-vu/pull/19) | 218deae2f8913b086789c37d2d741ff6e9d4bddc |
| [#20](https://github.com/lotrinhaicanban/ai-cong-vu/pull/20) | b4842c0b108f0815f20df9449ab69dcfba22a5e6 |
| [#21](https://github.com/lotrinhaicanban/ai-cong-vu/pull/21) | c3b9e72a5f43a15502158b14cbde730d6e54116f |

## Phương pháp

Dùng cây #21 kế thừa #16, #18, #19 và đồng bộ thay đổi #20. Đối chiếu trực tiếp hai HEAD #20/#21 vì lịch sử có hai commit FIX01 độc lập. Khác biệt nằm trong 10 đường dẫn WEB-010. Đã tách dòng tiêu đề WEB-010 khỏi vùng ghi chú chung để tránh xung đột ROADMAP và CHANGELOG, kiểm lại trên GitHub. Lấy thêm đúng phần chênh lệch #17 so với production gồm ba tệp kiểm tra và báo cáo, hai mục nhật ký và cấu hình chặn deployment. Giữ header và toàn bộ cờ chặn, thêm chặn riêng nhánh QA. Commit đơn cha, không hợp nhất PR. Không phát hành riêng nhánh QA.

## Kiểm tra trên bản tích hợp

- Lint, typecheck, content:verify-sources, static build, postbuild đều kết thúc mã 0. npm ci đã chạy từ lock, có cảnh báo ESLint 9 hết hỗ trợ. npm audit --omit=dev không báo lỗ hổng tại thời điểm chạy. Không thay dependency.
- Playwright Chromium trên export cục bộ, 21 trang × 6 chiều rộng (320/360/390/430/768/1440) × sáng/tối = 252 lượt. 166 URL phân biệt, kiểm đường dẫn nội bộ, fragment, font Việt, reduced motion, HTTP 404 chung, HTML lớn nhất 81.622 byte. Không gửi yêu cầu xác minh trang ngoài.
- 13 tệp tải bằng bàn phím khớp SHA-256. Hai đường dẫn /toolkit/sk04.zip và /toolkit/sk04-prompt.txt trả 404. Trang Skill và lab SK04 đều chỉ cho tải MD. Đã kiểm lại sau xác nhận và đổi nhiệm vụ, không có nút sao chép hoặc mở ChatGPT trong lượt SK04. B04 độc lập giữ nguyên. 82 tệp xuất đã quét dấu hiệu prompt và đường dẫn bị khóa.
- 8 bài, 40 bước, đặt lại và lưu trữ bị chặn, 40 cặp, 7 truy vấn sai, 26 lượt đọc clipboard, xử lý từ chối, 9 ứng dụng, 26 đích và 13 cổng quyền. Ảnh 390/1440 px sáng và tối chụp cục bộ. Premium 16 slide giữ SHA-256 04fe81b8b8efafa20cbae93c059566ce46b9994b2502047be5dcab3648c752bb, kiểm chuyển 1 → 2.
- check-fix03.py và check.py --history với cache blob GitHub của WEB-009B. Sáu lượt T13/T11 vẫn NOT RUN. Bốn manifest ứng viên khớp gói và prompt. Không đổi snapshot, Skill gốc, bằng chứng hoặc MEDIA-001.

## Điều kiện trước phát hành

Chủ dự án duyệt riêng phạm vi Beta và cách tích hợp. Trước cập nhật production phải so lại cây chuẩn bị phát hành với mốc này, đặc biệt cờ deployment, 13 hash và không có đường vòng SK04. Sau khi được phép phát hành mới kiểm HTTP thật, cache CDN, header, thiết bị thực. Không coi 404 cục bộ là kết quả trên Vercel. Đợt này không chạy Free, Excel thủ công, UAT hoặc nghiệm thu nghiệp vụ.
