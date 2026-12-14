# WEB-013D · Bàn giao 14/12/2026
Nhánh codex/web-013d-sk03-professional hướng vào codex/web-013c-sk02-professional. Chặn Git deploy. Không merge chuỗi #23–25.

- [Rà soát](TASK-WEB-013D-audit.md) · [Thiết kế](TASK-WEB-013D-design.md) · [QA](TASK-WEB-013D-qa.md)
- [Manifest](../development/candidates/SK03/v0.3/manifest.json) · [Mẫu Office](../development/sk03-professional/samples) · [Tình huống](../development/sk03-professional/scenarios.md)
- Chạy trong development/sk03-professional với Python UTF-8, skills-ref, PyYAML, PyMuPDF, python-docx, openpyxl. Theo thứ tự generate.py, engine.py, test_engine.py, reports.py. Chạy render.ps1 bằng Word. Chạy node workbook.mjs với @oai/artifact-tool ngoài dự án, bỏ tệp inspect khỏi commit, chạy excel.ps1 trên Excel rồi python verify.py. Chạy research/web-013a/check.py từ gốc. Dùng bản sao khi tái xuất Office do metadata có thể thay đổi.
- Bước tiếp theo là thử prompt trong phiên tách biệt, lưu bằng chứng theo WEB-013A. Kiểm chuyên môn riêng trước quyết định phát hành. Không dùng bản nháp thay phiên bản công khai.

Bảo lưu SK01 7/44, trọng điểm 5/36, FIX03 NOT RUN, 87 Multi-AI cũ, 42 SK01 v0.4, sáu biến thể T09 và 42 SK02 v0.3 đều NOT RUN. Native chưa chạy.
