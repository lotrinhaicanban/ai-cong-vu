# SK07 Professional — Kế hoạch & theo dõi công việc · v0.1 DRAFT

Đào tạo giả lập; không API, không phát hành. Mở **SK07-DEMO.html** để xem sáu kết quả sinh trước, không cần Python. Nếu muốn tái sinh, dùng RUN-DEMO.cmd trên Windows có Python 3.9+ hoặc python demo.py. Bản HTML không nhập dữ liệu mới; không gửi dữ liệu thật.

## Chạy ngoại tuyến
Tại development/sk07-professional:
```sh
python skill/sk07-work-planner/scripts/planner.py --confirm-synthetic fixtures/plan.json --task tracker --out output-new
python demo.py
python -m unittest discover -s tests -v
```
Chỉ dùng cờ xác nhận khi thực sự có quyền, nguồn giả lập và không nghi nhạy cảm. Nếu chưa rõ, dừng. Mỗi lần tạo thư mục mới; JSON chuẩn, Markdown, CSV, manifest và prompt tùy chọn. Không cần AI.

## Bàn giao SK06
Với repo hoặc full ZIP (có thư mục SK06 phụ thuộc):
```sh
python import_sk06.py --confirm-synthetic --meeting ../sk06-professional/fixtures/meeting.json --base fixtures/plan-base.json --review fixtures/review-sk06.json --out import-new
```
Review mẫu chỉ dành cho dữ liệu hư cấu, không phải phê duyệt nghiệp vụ thật. Không tự sinh review. Adapter tái chạy SK06 đã ghim; chỉ M04 sau review đi vào plan, M05 chờ. SK03-D03 luôn chờ. Xem [hợp đồng](skill/sk07-work-planner/references/contract.md) và [quy trình](skill/sk07-work-planner/references/workflow.md). [Ma trận](matrix.json), [registry](registry.json). Không tự chuyển SK02; Office/native/AI thực tế chưa chạy.
