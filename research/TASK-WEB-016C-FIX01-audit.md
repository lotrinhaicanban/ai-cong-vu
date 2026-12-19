# Tổng rà soát thiết kế, code và hướng đi AI Công Vụ · WEB-016C-FIX01
19/12/2026 · Phạm vi audit: từ thiết kế TASK-001/WEB-001 tới PR #49. Phần thực thi là sửa C, không mở rộng D.

## Kết luận
**Đúng mục tiêu sau khi chuyển Online First; trước đó đã lệch ở cách đưa sản phẩm đến học viên.** Đích gốc là học online, ngắn, trực quan, công việc giả lập, người học thực hành và kiểm chứng. Hybrid là phương pháp xử lý, không phải ứng dụng Windows học viên phải cài. Không bỏ thành quả kỹ thuật WEB-013–016A: coi đó là nguồn tham chiếu/dev/QA; chỉ chuyển thành phần đã kiểm sang website. Không đếm số PR, số test tĩnh hay số Skill làm số buổi học đã nghiệm thu.

## Nguồn đã rà soát
- [WEB-001 đặc tả gốc](TASK-WEB-001-content-plan.md), [WEB-004 UI](TASK-WEB-004-review.md), [WEB-005 trải nghiệm học](TASK-WEB-005-learning-experience.md), [WEB-005C](TASK-WEB-005C-design-research.md), [WEB-006](TASK-WEB-006-qa.md), [WEB-007](TASK-WEB-007-qa.md), [WEB-008](TASK-WEB-008-qa.md), [WEB-010 điều kiện](TASK-WEB-010-acceptance.md), [WEB-011](TASK-WEB-011-handover.md), [WEB-012B](TASK-WEB-012B-handover.md), [trọng điểm lớp](../pilot/teaching-priority-tests.md).
- [WEB-013H QA](TASK-WEB-013H-qa.md), [WEB-013J bàn giao](TASK-WEB-013J-handover.md), [WEB-014 readiness](TASK-WEB-014-readiness.md), [014A kiến trúc Hybrid](TASK-WEB-014A-hybrid-architecture.md), [015A UX](TASK-WEB-015A-ux.md), [015E nghiệm thu](TASK-WEB-015E-acceptance.md), [016A thiết kế](TASK-WEB-016A-design.md), [016B audit](TASK-WEB-016B-audit.md), [016B kiến trúc](TASK-WEB-016B-architecture.md), [016B roadmap](TASK-WEB-016B-roadmap.md), [016C thiết kế](TASK-WEB-016C-design.md) và code 3 route, worker, registry, builder/check-export/browser harness.
- Đã đọc lại metadata **49/49 PR** qua GitHub. Kiểm toàn tree Git head PR #49 và production, đối chiếu path/blob SHA. [Ma trận kiểm kê](TASK-WEB-016C-FIX01-audit-results.json). Không tuyên bố đọc từng dòng 1.095 tệp; lịch sử 016B có kiểm kê 442 blob local; lần này audit tập trung quyết định, thiết kế, tập source ảnh hưởng.

## Lịch sử và lệch hướng
| Giai đoạn | Đúng / chưa đúng | Điều chỉnh |
|---|---|---|
| TASK-001–006, WEB-001–008 | Đúng: 8 buổi ×90 phút, 5 Skill nền, Lab, 30 tình huống về sau; học theo 5 bước; nguồn/phiên bản ghim. UAT còn vướng nội dung dài, mobile và tự học. | Giữ cấu trúc, ưu tiên học viên thao tác thật trong website; không tăng số bài tùy tiện. |
| WEB-009–012B | Đúng: sửa khóa SK04, kiểm nguồn, Toolkit và multi-AI; production V1.1 Beta. Hoãn nghiệm thu nghiệp vụ. | Tách Beta kỹ thuật khỏi bản đã duyệt sử dụng công vụ. |
| WEB-013 A–J/FIX | Có giá trị: registry, rubric, Free Test Lite, deterministic. Rẽ sang runner API làm tăng công sức, không phù hợp Free theo phản hồi chủ dự án. 39 Free NEED REVIEW không phải đạt. | Chỉ dùng AI tùy chọn khi cần, không buộc API/nhập từng prompt, giữ nợ. |
| WEB-014 | Mở rộng 5 Skill có phê duyệt, nghiệp vụ phù hợp; phát triển engine chuẩn giúp tái dùng. Chưa tích hợp người học và chưa nghiệm thu. | Không coi 30 route local = 30 route online; port theo nhóm có cổng. |
| WEB-015–016A | Kiến trúc và QA/Office tốt cho dev, nhưng launcher, tệp trung gian và Python/Office local là sai đích phân phối học viên. | Dừng phân phối desktop; bảo toàn lịch sử và mã làm tham chiếu. |
| WEB-016B–C | Đúng hướng trở lại Next static/Worker; 3 route mẫu. C ban đầu chưa thể build/browser. | FIX01 chạy lại thật và xử lý lỗi bundling, giữ default disabled. |
| WEB-016D–019 | Kế hoạch, không phải kết quả đã thực hiện. | Từng giai đoạn có cổng kỹ thuật + trải nghiệm; không làm cả 27 route trước khi C ổn. |

## Nợ tích hợp Git
- 49 PR: 14 merged, 35 open (34 Draft); #23–49 là **27 Draft nối đúng SHA base liên tiếp**. PR #1–22 cũng có 8 PR open, không tự đóng.
- Production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2, 325 blob; C a2b7f392f64b52afab1cb4d1f341518cf39dd0b8, 1.095 blob. 315 giống SHA, 770 thêm, 10 đổi, 0 xóa. Website production 88 blob; C 98 blob (7 tệp có thay đổi và 10 thêm). Trước C (016B audit) 87/88 byte giống production — một bằng chứng trực tiếp rằng tiến độ code không đồng nghĩa tiến độ sử dụng website.
- PR #28 từng báo 102 thay 132; HEAD hiện tại abbfed1dfe299ba1e7755ee203429947ed60a561 có message sửa số tổng thành 132. Không tạo lại lỗi thống kê, không đổi kết quả NOT RUN.
- README/ROADMAP trước audit có tình trạng lịch sử xen nhiệm vụ mới, dễ hiểu sai “đã hoàn thành”; có CHANGELOG song chưa có một trang current state và nhật ký chuẩn bắt buộc. Bổ sung PROJECT-STATUS, PROJECT-LOG, quy tắc AGENTS. Không ghi đè tài liệu lịch sử.
- Khi đến release phải tạo nhánh chọn lọc từ production sau duyệt riêng và chuyển file public-safe, không merge 27 PR một lượt. Không chuyển code private candidate, raw evidence, expected answers vào public export.

## Phát hiện kỹ thuật và người học ở C
1. P0 **default build leak** được tái hiện bằng Next build thực: postbuild fail ở `_next/static/chunks/861.c3dd7a17e791cb04.js`, chứa engine marker và fixture SHA dù flag không bật. Webpack alias không đủ vì đường phân giải RSC/tsconfig vẫn tới client. Scanner cũ chặn đúng; chưa deploy nên không có bằng chứng leak production. FIX01 tách tsconfig mặc định trỏ stub, tsconfig pilot trỏ client; dùng typescript.tsconfigPath của Next; giữ scanner và kiểm lại hai build.
2. P1 Browser harness cũ bị lỗi locator role=alert vì Next route announcer cũng có role=alert. Dùng locator có nội dung lỗi; không nới assertion.
3. P1 UX nguồn trước xử lý: C mô tả mẫu nhưng chỉ hiển thị nguồn đầy đủ sau khi chạy, chưa đảm bảo học viên có thể đọc và tự nhận diện trước. Thêm accordion nguồn mẫu ghim sau consent, không thêm upload/input tự do, không thêm đáp án/golden. Đọc source trước vẫn là lựa chọn, không ép thao tác thừa.
4. P1 QA chưa có runner tái lập một lệnh, trước đó do npm offline cache/binary thiếu. QA mới cài package lock thực bằng Node22 và Chromium thật (browser package dev riêng, không thêm website dependency). Bổ sung script kiểm cả build/gate/browser/regression, fault injection UI timeout/revoke/stale. Chỉ nói đạt ở phạm vi đã thực chạy.
5. P0 khóa SK04, D03/G01, nghiệp vụ/native/pháp lý vẫn giữ nguyên; không cố bypass bằng port, không mang proof kỹ thuật sang PASS chuyên môn.
6. P2 mục tiêu giảm click/thời gian và dễ tự học chưa đo UAT; không sử dụng chỉ số số ca QA thay thế. Ưu tiên một workflow giao ban sau khi Office/bridge qua gate, UAT một nhóm nhỏ, không ép 384/180/360 lượt AI.

## Quyết định tiếp tục
Sửa C, chạy hai build và browser thật, ghi log. Nếu đạt cổng kỹ thuật mới đề nghị duyệt D theo lát dọc workflow giao ban (không tự mở hết route, không triển khai). D vẫn cần registry đủ 30 ứng viên theo thiết kế, các nhóm triển khai sau duyệt và parity từng task; aliases cũ chặn, không thay lịch sử. Chưa xác nhận UAT/chuyên môn, không merge/deploy.
