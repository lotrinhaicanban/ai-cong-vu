# SK10 Professional · v0.1 DRAFT
Giao tiếp và hướng dẫn nội bộ — 6 tác vụ Hybrid, không API. Chỉ dữ liệu giả lập.
- Mở SK10-DEMO.html để xem mẫu ngoại tuyến, trường bảo toàn và prompt tùy chọn. HTML là demo tĩnh, không tự xử lý JSON.
- Python 3.9+: chạy `python demo.py` hoặc RUN-DEMO.cmd để tạo JSON, Markdown, CSV, prompt và manifest SHA-256 cho 6 mẫu. Không cần dependency ngoài thư viện chuẩn.
- Với fixture giả lập mới: `python skill/sk10-internal-communication/scripts/communication.py --confirm-synthetic fixtures/reschedule.json --out local-result`. Đích phải chưa tồn tại. Nếu quyền chưa rõ/nghi nhạy cảm không chạy.
- AI tùy chọn: dùng prompt sinh sẵn trong chat Free; nếu có JSON phản hồi, thêm `--candidate response.json` vào lệnh (không ghi đè bản offline). Dù STRUCTURE_OK_NEED_REVIEW vẫn cần người đọc nội dung diễn đạt.
- QA: `python -B -m unittest discover -s tests -p 'test_*.py'`; `python -B tests/qa_demo.py` (Node cho JS mock); `python -B generate.py`; `python -B pack.py SK10-v0.1-draft.zip`. Native ZIP độc lập chưa cài trên nền tảng.
Không gửi tự động; không xác nhận nhận/duyệt thật, không quy định/pháp lý, không dùng dữ liệu thật. Công văn có giá trị hành chính chuyển SK01/SK05. Giữ SK04 khóa. 72 tổ hợp AI NOT RUN; không đồng nhất kết quả offline và AI.
