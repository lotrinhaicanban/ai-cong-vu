# SK08 Professional — Tra cứu và đối chiếu quy định · v0.1 DRAFT

Chỉ mô phỏng; không xác minh pháp luật, không API, không phát hành.
Mở **SK08-DEMO.html** để xem sáu kết quả mẫu sinh sẵn (không cần Python). Nếu muốn tái sinh, dùng RUN-DEMO.cmd trên Windows có Python 3.9+ hoặc python demo.py. Không nhập hồ sơ thật. HTML không xử lý dữ liệu tùy ý.

```sh
python skill/sk08-source-review/scripts/review.py --confirm-synthetic fixtures/source-review.json --task claim-check --out output-new
python demo.py
python -m unittest discover -s tests -v
```

Chỉ sử dụng cờ khi thực sự có quyền, chỉ nguồn giả lập, không nghi nhạy cảm. Nếu chưa rõ, dừng. Mỗi lần tạo thư mục riêng: JSON nguyên văn, Markdown, 2 CSV, manifest và prompt tùy chọn. Không cần AI để nhận kết quả ngoại tuyến.
- [Skill](skill/sk08-source-review/SKILL.md), [hợp đồng](skill/sk08-source-review/references/contract.md), [quy trình](skill/sk08-source-review/references/workflow.md).
- [Nguồn mô phỏng](fixtures/source-review.json), [mẫu trống](fixtures/source-template.json), [ma trận](matrix.json), [registry](registry.json).
- Source Tools nguyên byte từ SK07, nguồn gốc SK06. Unit helper pin chạy trong repo hoặc full ZIP có tệp SK07 phụ thuộc.
- Chỉ mã mô phỏng, locator fixture. Trích dẫn tồn tại và khoảng ngày khớp không chứng minh nội dung pháp lý. Không tự xác định luật thật hoặc tư vấn áp dụng; người có thẩm quyền kiểm văn bản gốc và duyệt.
- Office/AI/native chưa kiểm chứng. Không tự link website, chuyển SK01/SK05 hoặc mở khóa SK04.
