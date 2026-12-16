# Quy trình offline
Chỉ dùng dữ liệu giả lập, không chạy trên hồ sơ thật. Không có mạng, model, Office, OCR.
- Tạo bản JSON riêng với schema AICV-SK06-1, gate true/synthetic-only/false; có meeting_id ASCII, context, purpose, source_packet. Để ghim nguồn mới, chưa gắn annotation, chạy `python scripts/meeting.py --confirm-synthetic pin input.json --out pinned.json`. Hash đã tồn tại mà sai sẽ không tự sửa. Dữ liệu đã ghim chỉ được thay bằng bản mới và gắn nhãn lại.
- `python scripts/meeting.py --confirm-synthetic run pinned.json --task minutes --out output-new`. Packet có ID, từng source hash, mã đoạn Dxxx, vị trí ký tự; xem result.json. Thư mục đích phải mới. Annotation do người vận hành gắn, không phải AI.
- Nếu muốn AI hỗ trợ diễn đạt, mở prompt.txt sau khi tự kiểm quyền; dán vào phiên mới của nền tảng được phép. Lưu JSON trả về riêng, kiểm cấu trúc với `python scripts/meeting.py --confirm-synthetic check pinned.json response.json --task minutes`. Không nhập gợi ý AI vào các cờ xác nhận.
- Xuất handoff-review.csv chỉ gồm nhiệm vụ đáp ứng điều kiện đầu vào, chưa dispatch. Không tự động kết nối SK07.
