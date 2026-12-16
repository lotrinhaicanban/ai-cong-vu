# SK09 Professional — Quản lý hồ sơ & bàn giao · v0.1 DRAFT

Mở **SK09-DEMO.html** để xem sáu kết quả mẫu sinh sẵn, không cần Python hoặc API. Muốn tái sinh dùng RUN-DEMO.cmd trên Windows có Python 3.9+ hoặc python demo.py. Không nhập hồ sơ thật; HTML không xử lý dữ liệu mới.

```sh
python skill/sk09-dossier-manager/scripts/dossier.py --confirm-synthetic fixtures/dossier.json --task compare --out output-new
python demo.py
python -m unittest discover -s tests -v
```

Chỉ dùng cờ khi thực sự có quyền, chỉ metadata giả lập và không nghi nhạy cảm. Chỉ đọc JSON metadata; không quét thư mục hay mở tệp theo tên. Đầu ra JSON chuẩn, MD, 2 CSV, manifest SHA và prompt tùy chọn. Không cần AI cho kết quả offline.
- [Skill](skill/sk09-dossier-manager/SKILL.md) · [hợp đồng](skill/sk09-dossier-manager/references/contract.md) · [quy trình](skill/sk09-dossier-manager/references/workflow.md).
- [Fixture giả lập](fixtures/dossier.json) · [mẫu trống](fixtures/dossier-template.json) · [matrix](matrix.json) · [registry](registry.json).
- Helper nguyên byte từ SK08/SK07/SK06; unit pin chạy repo hoặc full ZIP kèm tệp SK08 phụ thuộc.
- Hash khai báo không xác minh byte thực; tên gần giống chỉ cảnh báo, không tự ghép/xóa. Không suy trang cuối, bản chính thức, thời hạn lưu hoặc độ mật. Không OCR thay SK04. Phiếu bàn giao luôn chưa chấp nhận.
- Chưa kiểm Office, AI/native, chuyên môn. Không tự tích hợp website, phát hành hoặc mở SK04.
