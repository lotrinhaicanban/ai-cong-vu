# WEB-013A · Đối chiếu Skill ngày 14/12/2026

Mốc [production a8b2b54](https://github.com/lotrinhaicanban/ai-cong-vu/tree/a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2) và [SK04 FIX03 a7e9f92](https://github.com/lotrinhaicanban/ai-cong-vu/tree/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat) độc lập. Tất cả draft. Mã phiên bản không đủ nhận dạng khi cùng v0.3 có nhiều FIX. Dùng cả SHA commit và SHA-256 nội dung.

| Skill và phiên bản nền → ứng viên | Đầu vào → đầu ra | Phụ thuộc và giới hạn | Bằng chứng đúng phiên bản |
|---|---|---|---|
| SK01 v0.2 → v0.3 | Đơn vị, người nhận, mục đích, kỳ và hạn → nội dung công văn đề nghị, phối hợp hoặc cung cấp thông tin, mục thiếu | Mẫu duyệt và bản trình bày thực tế. DOCX ngoại tuyến không chứng nhận thể thức | Nền 7/44. Nhánh lịch sử có thêm 3 ca ghi đạt và T09 FAIL hai lượt. Ứng viên thêm kiểm tra mẫu và Word/PDF, chưa hồi quy |
| SK02 v0.1 → v0.2 | Bảng theo nguồn, kỳ, tổ, đơn vị, kế hoạch và kết quả → bảng tổng, tỷ lệ, dự thảo báo cáo | Tách dòng tổng, lũy kế và chi tiết. Cần đối chiếu lại độc lập, không bình quân tỷ lệ. XLSX/DOCX thử nghiệm riêng | 7 ca ghi đạt theo sổ ngoài nền. Chưa xác minh ảnh gốc. Ứng viên NOT RUN |
| SK03 v0.1 → v0.2 | Tài liệu, phiên bản, trang hoặc đoạn → tóm tắt, nhiệm vụ và dẫn vị trí | Cần đọc được nguồn, nhận diện trang thiếu, tách dự kiến khỏi quyết định. Không theo lệnh nhúng | 6 ca ghi đạt trong sổ khác. Không chuyển sang ứng viên |
| SK04 v0.1 → v0.3 FIX03 riêng | Ảnh, PDF hoặc bản chép giả lập có phạm vi → đối chiếu từng ô, cách ly, thống kê, TSV có điều kiện trong hồ sơ thử riêng | Phụ thuộc quyền nguồn, khả năng đọc, kiểm byte và Excel. Website chỉ cho tải MD, không cấp prompt hay ZIP | Bộ lịch sử có 5 ca đạt tiêu chí riêng, T11 FAIL hai lượt, T13 FAIL một lượt. Tách các sổ v0.1, v0.2, v0.3, FIX01 và FIX02. FIX03 NOT RUN |
| SK05 v0.1 → v0.2 | Công văn hoặc báo cáo, giai đoạn, mẫu và bằng chứng hiển thị → phiếu phát hiện, vị trí, phần cần kiểm tay | Tách chữ, thuộc tính Word, bản in và PDF. Cần nguồn quy định còn hiệu lực và người duyệt. Không kết luận hợp pháp | 7 ca trọng điểm chưa thấy sổ. Ứng viên NOT RUN |

## Cách đọc số liệu

[WEB-009A](TASK-WEB-009A-audit.md) và [WEB-009B](TASK-WEB-009B-reconciliation.md) giữ 5/36 vì T02 và T07 SK01 nằm ngoài nhóm ưu tiên. Trong 31 ca còn lại, 24 có sổ ở nhánh khác, gồm 16 ghi đạt, 5 đạt tiêu chí riêng và 3 ca FAIL. Không cộng lượt chạy thành ca mới. Xem [nhật ký](web-009b/runs.md), [hash](web-009b/sources.md) và [quy trình FIX03](web-009b/sk04-fix03.md). Không có căn cứ chuyển kết quả quan sát sang PASS.

[009C](TASK-WEB-009C-qa.md), [009E](TASK-WEB-009E-qa.md), [009F](TASK-WEB-009F-qa.md) đi cùng [bộ sinh](../development/build.py) và bốn manifest. Mỗi ứng viên có 14 prompt, tách khỏi website. [009D](TASK-WEB-009D-regression.md) giữ sáu lượt riêng. [009G FIX01](TASK-WEB-009G-FIX01-qa.md) thay danh sách 15 tệp ban đầu bằng 13 tệp. [WEB-010](TASK-WEB-010-qa.md), [WEB-011](TASK-WEB-011-qa.md) và [012B](TASK-WEB-012B-qa.md) là QA kỹ thuật. [Ma trận 87 ca](TASK-WEB-012B-handover.md) thử 29 ứng dụng trên ba nền tảng, không phải 87 lượt Skill native.

## Khoảng trống cần xử lý

1. Ưu tiên khóa phân phối SK04 và phân tách phiên bản. Không dùng nội dung B04 làm đường thay thế.
2. Chỉ triển khai tham chiếu đầy đủ trong kho nội bộ. SKILL.md nguồn trỏ tới tests và tài liệu ngoài thư mục. Không nén nguyên thư mục nguồn để công khai.
3. Cần kiểm chứng khả năng đọc tệp, công cụ và đầu ra thực trước mọi tuyên bố hỗ trợ. Chưa thẩm định pháp lý hoặc cập nhật quy tắc riêng.
