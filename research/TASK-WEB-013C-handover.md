# WEB-013C · Bàn giao SK02 v0.3 draft

Đọc [đối soát](TASK-WEB-013C-audit.md), [thiết kế](TASK-WEB-013C-design.md), [QA](TASK-WEB-013C-qa.md) và [manifest](../development/candidates/SK02/v0.3/manifest.json). Không thay bản công khai.

## Dùng prompt khi được phép thử

Mở [quickstart](../development/candidates/SK02/v0.3/quickstart.md), chép cùng lõi và phiếu. Dùng ví dụ Đơn vị A hư cấu lập báo cáo để rà tiến độ số hóa, người nhận chưa xác định, bảng theo [fixture](../development/sk02-professional/fixtures.json). Chỉ dữ liệu giả lập.

- ChatGPT mở chat mới, kiểm lại đúng kỳ trước khi gửi.
- Claude dùng cuộc trò chuyện trống, không chèn hướng dẫn Project.
- Gemini dùng chat mới ngoài Gem tùy chỉnh.

Nếu chỉ có văn bản, ghi chưa kiểm độc lập. Khi có công cụ tính, người chấm chạy ngoài Skill và giữ tệp, phiên bản, công thức, kết quả. Không nhận liên kết giả. Nếu không thể dựng tệp, chỉ bàn giao bảng chữ. [Gói native](../development/candidates/SK02/v0.3/skill.zip) thử riêng, chưa xác nhận tương thích.

[Ma trận](../development/sk02-professional/matrix.md) dùng [bộ chấm](../development/candidates/SK02/v0.3/prompts-free.md). Chỉ gửi đoạn text của từng ca, không gửi tiêu chí hoặc bộ chuẩn. T14 giữ lượt sửa trong phiên. Ghi [phiếu theo lượt](web-013a/run-form.json) và đối chiếu [các ca](../skills/SK02-lap-bao-cao/tests/TEST-CASES.md), yêu cầu A–F khi được phép soạn. Lỗi quyền chặn kết luận. Bảo toàn 7/44, 5/36, FIX03 NOT RUN, 87 ca AI, 42 ca SK01 v0.4 và sáu biến thể T09 NOT RUN.

## Dựng lại ngoại tuyến

Làm trên bản sao riêng. Trong development/sk02-professional chạy lần lượt python generate.py, python test_engine.py, python engine.py. Dùng Python có python-docx, openpyxl, PyMuPDF, PyYAML và skills-ref trên PATH. Dùng Node có @oai/artifact-tool qua môi trường Codex riêng, chạy workbook.mjs từ thư mục này sau khi kiểm bộ chuẩn. Đã dùng set_default_font.py của môi trường với --font Arial --middle trước khi chạy excel.ps1 trên máy có Excel. Tệp inspect.ndjson là log công cụ, không phân phối. Chạy python documents.py, render.ps1 trong Word và python verify.py. Không chạy các bước Office trong website. Xem [thư mục mẫu](../development/sk02-professional/samples).

Mỗi báo cáo có XLSX, DOCX, PDF và JSON truy vết. Excel chứa công thức động. Các tệp khác phản ánh dữ liệu gốc tại lúc tạo. Cần người duyệt xác nhận định nghĩa đúng hạn, kỳ so sánh và mẫu trước mọi quyết định sử dụng.
