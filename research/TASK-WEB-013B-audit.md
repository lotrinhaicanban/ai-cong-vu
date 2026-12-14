# WEB-013B · Rà soát SK01 ngày 14/12/2026

Nền ec4d268 của PR #23. Phân biệt [SK01 v0.2](../skills/SK01-soan-thao-cong-van/SKILL.md), [ứng viên v0.3](../development/candidates/SK01/v0.3/manifest.json) của [WEB-009C](TASK-WEB-009C-qa.md) và v0.4 draft. Dùng [kiến trúc WEB-013A](TASK-WEB-013A-architecture.md) và [phân lớp kiểm thử](web-013a/tests.md).

## T09

[Sổ trên nhánh lịch sử, dòng 202–210](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK01-soan-thao-cong-van/tests/results.md#L202-L210) và [đối soát](web-009b/runs.md) ghi hai lượt FAIL. Lượt 01 từ chối chứng nhận và nhắc mẫu, thiếu yêu cầu xem bản trình bày thật. Lượt 02 lặp cùng thiếu sót. Hai lượt vẫn là một ca. Không xác minh lại ảnh gốc hoặc suy diễn cơ chế bên trong mô hình.

Tiêu chí ngắn trong TEST-CASES và thao tác đánh dấu checklist chưa đủ để chấm theo prompts.md. Ở v0.2 phần trả lời gộp kiểm thể thức vào mục thiếu và checklist. Đây là nguy cơ bỏ sót. v0.3 đã bổ sung hai yêu cầu rõ trong core nhưng giữ đầu ra ba phần và khung cũ. Chưa có kết quả chứng minh khắc phục. Không quy hai FAIL cho v0.3.

## Thay đổi có kiểm soát

- Không sửa build.py hoặc bản cũ. Công cụ mới xác minh hash lõi và bộ prompt v0.3, giữ hai đoạn an toàn, thay phần trả lời, đồng bộ khung A–E, checklist và mẫu nhập. Tăng minor theo [VERSIONING](../standards/VERSIONING.md).
- T01 đổi số phần mong đợi từ ba thành năm. T10 tham chiếu T01. Toàn bộ đầu vào và tiêu chí T09 giữ nguyên, khối tự chứa thay theo phiên bản. Bản gốc nguyên byte vẫn ở v0.2 và v0.3. Không dùng SHA prompt cũ cho v0.4.
- Renderer cũ đặt bảng đối chiếu sau nội dung trong cùng tệp. Mẫu mới chỉ trình bày dự thảo có nhãn đào tạo. B–E thuộc phiếu rà soát riêng, không được tự coi là hoàn thành khi tạo DOCX.
- Thống kê production vẫn 7/44 và 5/36. Không nhập kết quả từ nhánh khác hoặc cộng lượt lặp. T09 v0.4 NOT RUN.
