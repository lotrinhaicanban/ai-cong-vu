# TASK-WEB-007 — Thư viện ứng dụng theo công việc

Ngày 13/12/2026. Bản nháp trên codex/web-007-work-library, nền production 2a74f7eddd8dbecb82be15d3a251692466790540 gồm PR #9, #10 và #11. Chưa duyệt hợp nhất hoặc triển khai. Tắt Git deployment riêng cho nhánh này.

## Phản hồi WEB-006

Chủ dự án cho biết 4 tiêu chí được chấm 3/5 và 3 tiêu chí chưa đánh giá. Không có điểm riêng theo tên tiêu chí hoặc bằng chứng đầu ra AI trong phản hồi này. Chưa nghiệm thu nghiệp vụ. Không suy ra điểm cho các tiêu chí còn thiếu, không cộng kết quả vào TASK-006.

## Danh mục và nguồn

Tại /ung-dung/, mỗi mục có mô tả, mục tiêu, dữ liệu cần chuẩn bị, thao tác, giới hạn và bước kiểm chứng. Danh mục dùng [bài học và bài tập học viên](../website/content/lessons.json), [quickstart](../website/content/skills.json) và [29 nguồn được ghim theo Git blob](../website/content/allowlist.json). Bảng ghi bài kèm phiên bản và tệp giả lập thực tế. Mã Skill là liên kết đến quickstart. Mỗi mã bài mở prompt cùng mã. Cột cuối giới hạn phần luyện Skill theo [ma trận WEB-006](TASK-WEB-006-qa.md).

| Công việc | Nhóm | Bài | Nguồn giả lập | Phạm vi Skill |
| --- | --- | --- | --- | --- |
| Viết lời nhắc lịch họp | Soạn thảo | B01 v0.2 | [B01-meeting](../datasets/B01-meeting.txt) | Chỉ theo bài |
| Soạn công văn đề nghị | Soạn thảo | B03 v0.1 | [B03](../datasets/B03-soan-thao-van-ban.txt) | [SK01 v0.2](../skills/SK01-soan-thao-cong-van/quickstart.md) soạn nội dung |
| Tổng hợp tiến độ số hóa | Báo cáo và số liệu | B02 v0.2 | [B02-progress](../datasets/B02-progress.txt) | [SK02 v0.1](../skills/SK02-lap-bao-cao/quickstart.md) rà đầu vào |
| Trích bảng từ bản quét | Xử lý tài liệu | B04 v0.1 | [B04](../datasets/B04-so-hoa-tai-lieu.txt) | [SK04 v0.1](../skills/SK04-so-hoa-trich-xuat/quickstart.md) bản chép OCR |
| Lập báo cáo số liệu | Báo cáo và số liệu | B05 v0.1 | [B05](../datasets/B05-bao-cao-so-lieu.txt) | [SK02 v0.1](../skills/SK02-lap-bao-cao/quickstart.md) hỏi bổ sung |
| Tóm tắt theo từng nguồn | Xử lý tài liệu | B07 v0.1.1 | [B07](../datasets/B07-su-dung-ai-skill.txt) | [SK03 v0.1](../skills/SK03-tom-tat-van-ban/quickstart.md) chỉ tóm tắt |
| Đối chiếu phạm vi quy định | Tra cứu và kiểm tra | B06 v0.1 | [B06](../datasets/B06-tra-cuu-phap-luat.txt) | Chỉ theo bài, nguồn hư cấu |
| Rà tiến độ và đề nghị bổ sung | Báo cáo và số liệu | B08 v0.1 | [B08](../datasets/B08-thuc-hanh-tong-hop.txt) | Chỉ theo bài, ba đầu ra |
| Kiểm tra thể thức văn bản | Tra cứu và kiểm tra | — | Chưa có mẫu độc lập phù hợp | [SK05 v0.1](../skills/SK05-kiem-tra-the-thuc/quickstart.md) chỉ đọc hướng dẫn |

[Danh mục](../website/app/ung-dung/catalog.ts) lấy đường dẫn và tiêu chí từ [nhiệm vụ hiện hành](../website/app/lab/tasks.ts). Không nhân bản prompt hay phiếu nhập. Tìm kiếm diễn ra trên trình duyệt, không gửi từ khóa, không thêm lưu trữ. Điều hướng điện thoại dùng nhãn ngắn “Ứng dụng”.

## QA cục bộ

- Node 22.24.0, npm ci (cảnh báo vòng đời ESLint 9), lint, typecheck, content:verify-sources và build tĩnh đã chạy thành công. 29 nguồn khớp, 8 bài, 8 bài tập, 8 bộ dữ liệu và 5 quickstart. Không thêm dependency.
- Bộ [library-qa.mjs](../website/scripts/library-qa.mjs) kiểm 9 mục, 6 cụm từ với dấu tiếng Việt, Unicode tổ hợp và không dấu viết hoa, 4 nhóm, lọc kết hợp, không có kết quả, xóa bộ lọc, focus và mở chi tiết bằng bàn phím. Kiểm 26 đích duy nhất gồm 8 bài, 5 Skill và 13 nhiệm vụ đúng mã. SK05 chỉ có một liên kết hướng dẫn.
- Chromium kiểm 20 trang có điều hướng ở 320, 360, 390, 430, 768 và 1440 px, sáng/tối (240 lượt), 40 lượt axe-core tại 390 px theo nhóm WCAG 2.0/2.1 A và AA. Kiểm phím, B01, lưu tiến độ, reduced motion, 23 lần sao chép, lỗi clipboard và 4 HTTP 404. Trang trình chiếu là route thứ 21, kiểm riêng 16 slide × 5 viewport trên Chromium, Firefox và WebKit, gồm thao tác bàn phím và animation. Kiểm toàn màn hình và hash srcDoc trên Chromium.
- [lab-qa.mjs](../website/scripts/lab-qa.mjs) kiểm 5 cặp cho phép và 35 cặp chặn, 7 URL sai, 13 đường vào, xác nhận quyền, 26 clipboard so với snapshot sau chuẩn hóa CRLF, lỗi từ chối clipboard và đặt lại.
- WebKit từng bỏ sót nhập liệu lúc trang tĩnh chưa gắn sự kiện. Đã khóa bộ lọc đến khi sẵn sàng. Thử lại tìm và lọc ngay khi mở, mở rộng toàn bộ ở 12 cấu hình trên mỗi trình duyệt Chromium, Firefox, WebKit. Không tràn ngang. Thêm 2 lượt axe trên thư viện mở rộng, không phát hiện vi phạm trong các quy tắc đã chạy.
- Rà diff và quét 73 tệp văn bản trong out theo dấu hiệu đường dẫn đáp án, sổ kiểm thử, ghi chú giảng viên và hồ sơ bàn giao. Không thấy các dấu hiệu này, không có tệp PDF, PPTX, Markdown hay ZIP trong bản xuất. HTML Premium giữ SHA-256 04fe81b8b8efafa20cbae93c059566ce46b9994b2502047be5dcab3648c752bb.

## Chạy lại và duyệt

Dùng máy chủ tĩnh phục vụ website/out kèm HTTP 404. Từ website, đặt NODE_PATH tới Playwright cài ngoài dự án rồi chạy hai bộ kiểm thử với URL máy chủ, ví dụ:

```sh
node scripts/library-qa.mjs http://127.0.0.1:3237
node scripts/lab-qa.mjs http://127.0.0.1:3237
```

Học thử bằng cách gõ “de nghi”, chọn Soạn thảo, mở cách làm rồi chọn Luyện SK01 với B03. Kiểm tra nguồn trước khi xác nhận quyền. Thử tìm SK05 và xác nhận chỉ có hướng dẫn. Cần chủ dự án đánh giá mức dễ tìm và tính hữu ích trước khi hợp nhất. Chưa chạy AI thực tế, chưa thử thiết bị vật lý hoặc trình đọc màn hình. QA kỹ thuật không thay cho nghiệm thu chuyên môn.
