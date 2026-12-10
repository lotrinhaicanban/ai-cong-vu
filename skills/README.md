# AI Skills
SK01 công văn; SK02 báo cáo; SK03 tóm tắt; SK04 số hóa; SK05 thể thức. SK01–SK05 có bản nháp; chưa nghiệm thu.

Mẫu: [SKILL.md](templates/SKILL.md), [ca kiểm thử](templates/TEST-CASES.md). Mỗi Skill có thư mục references/, templates/, examples/, tests/ khi có nội dung.

## SK01 v0.2 draft
- [SKILL.md](SK01-soan-thao-cong-van/SKILL.md)
- [Dùng ChatGPT Free](SK01-soan-thao-cong-van/quickstart.md)
- [Kiểm thử](SK01-soan-thao-cong-van/tests/TEST-CASES.md)
Đã rà soát tài liệu; Free T01–T07 đạt theo phản hồi người thử, 7/44 ca nền tảng; còn lại chưa chạy, chưa duyệt chuyên môn.

## SK02 v0.1 draft
- [SKILL.md](SK02-lap-bao-cao/SKILL.md)
- [Quickstart](SK02-lap-bao-cao/quickstart.md)
- [15 ca kiểm thử](SK02-lap-bao-cao/tests/TEST-CASES.md)
Chưa chạy nền tảng hoặc duyệt chuyên môn.

## SK03 v0.1 draft
- [SKILL.md](SK03-tom-tat-van-ban/SKILL.md)
- [Quickstart](SK03-tom-tat-van-ban/quickstart.md)
- [15 ca kiểm thử](SK03-tom-tat-van-ban/tests/TEST-CASES.md)
Chưa chạy nền tảng hoặc duyệt chuyên môn.

## SK04 v0.1 draft
- [SKILL.md](SK04-so-hoa-trich-xuat/SKILL.md)
- [Quickstart](SK04-so-hoa-trich-xuat/quickstart.md)
- [Dữ liệu giả lập](SK04-so-hoa-trich-xuat/examples/ocr-sample.txt)
- [15 ca kiểm thử](SK04-so-hoa-trich-xuat/tests/TEST-CASES.md)
Chưa chạy OCR/nền tảng hoặc duyệt chuyên môn.

## SK05 v0.1 draft
- [SKILL.md](SK05-kiem-tra-the-thuc/SKILL.md)
- [Quickstart](SK05-kiem-tra-the-thuc/quickstart.md)
- [Nguồn pháp lý](SK05-kiem-tra-the-thuc/references/legal.md)
- [15 ca kiểm thử](SK05-kiem-tra-the-thuc/tests/TEST-CASES.md)
Chưa chạy nền tảng hoặc duyệt chuyên môn.

## Tổng kết TASK-005
5/5 bản nháp, 75 kịch bản thiết kế (không phải 75 lượt nền tảng); SK01 giữ 7/44 ca đạt theo phản hồi người thử; SK02–SK05 chưa chạy. TASK-006 rà soát, chuẩn bị fixture, kiểm thử riêng từng chế độ, liên Skill và duyệt chuyên môn. Không phát hành v1.0 trước thử nghiệm.

## TASK-006A — rà soát tĩnh

Đã đối chiếu 75 kịch bản và 70 prompt Free, kiểm tra 5 gói lowercase bằng skills-ref và đưa 3 tệp nhị phân vào kho. [Ma trận](../pilot/TASK-006A/review.md), [kiểm tra tĩnh](../pilot/TASK-006A/static-check.md), [manifest](../pilot/TASK-006A/fixtures/manifest.md) và [hướng dẫn thử](../pilot/TASK-006A/run-guide.md).

[Đáp án riêng](../pilot/TASK-006A/answer-key.md) chỉ dành cho người chấm. Core và phiên bản Skill giữ nguyên. SK01 bảo toàn 3/44 ca đã ghi nhận. [Hồ sơ pháp lý](../pilot/TASK-006A/legal-review.md) liệt kê các mục cần xác minh tiếp trước khi đóng TASK-006A.

## Chuẩn bị lớp thử
[36 ca Free trọng điểm](../pilot/teaching-priority-tests.md), không thay tiêu chí nghiệm thu. [Sổ SK01](SK01-soan-thao-cong-van/tests/results.md) là nguồn trạng thái hiện tại; 3/44 ở TASK-006A là mốc lịch sử.
