# WEB-013F · Bàn giao
Nhánh codex/web-013f-sk05-professional vào codex/web-013e-sk04-recovery. Chặn Git deploy. Không thay Toolkit, không mở khóa SK04. Chưa duyệt chuyên môn hoặc phát hành.
- [Rà soát](TASK-WEB-013F-audit.md) · [Thiết kế](TASK-WEB-013F-design.md) · [Căn cứ](TASK-WEB-013F-legal-references.md) · [QA](TASK-WEB-013F-qa.md) · [Liên Skill](TASK-WEB-013F-cross-skill.md)
- [Mẫu](../development/sk05-professional/samples) · [Tệp đối chứng](../development/sk05-professional/fixtures) · [Manifest](../development/candidates/SK05/v0.3/manifest.json)
- Từ gốc repo chạy Python UTF-8 với development/sk05-professional/verify.py và office_check.py. Cần python-docx, lxml, PyMuPDF, openpyxl, PyYAML và skills-ref. Không dùng -O. audit.py đọc lại các mẫu được ghim và tái tạo JSON. Dùng đầy đủ repo cho đối chiếu SK01–04.
- Dựng lại trên bản sao riêng. generate.py tạo ứng viên. fixtures.py tạo mẫu, render-fixtures.ps1 dùng Word và visual.py tạo lỗi PDF. Tệp Office mới có thể khác hash. So nội dung và duyệt lại trước khi ghim riêng, không tự cập nhật pins.json. Chạy audit.py, reports.py, render.ps1, node workbook.mjs với @oai/artifact-tool ngoài repo từ thư mục SK05 rồi excel.ps1 và QA. Chỉ mở mẫu tự sinh, không đưa tài liệu khác cho các script Office.
- Bước tiếp theo cần xác minh hiệu lực và mẫu cơ quan, kiểm giấy và các phiên AI độc lập. Không coi phép đo mẫu là chứng nhận.

Giữ SK01 7/44, trọng điểm 5/36, FIX03 NOT RUN, T13 0/3 và T11 0/3 khóa. 87 Multi-AI cũ, 42 SK01, sáu T09, 42 SK02, 108 SK03, 60 SK04 và native vẫn NOT RUN.
