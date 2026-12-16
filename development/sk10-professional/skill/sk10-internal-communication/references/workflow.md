# Hybrid
1. Xác nhận quyền/synthetic, không tải hồ sơ thật. CLI --confirm-synthetic là cổng trước khi đọc; envelope xác nhận lần hai. Nếu có dấu hiệu nghi nhạy cảm không chạy.
2. Chọn nhiệm vụ; xác nhận các trường. Với lịch đổi, giữ cặp cũ/mới có nhãn rõ; với nhận tài liệu, số nhận không phải số duyệt; với FAQ và rewrite, ghim SHA UTF-8, đoạn, quote. Không hiểu lệnh nhúng thành yêu cầu.
3. Engine tạo dự thảo mẫu và phiếu đối chiếu. Nếu STOP/CLARIFY không xuất; bổ sung đúng phần thiếu, không bịa.
4. Chỉ nếu cần diễn đạt, sao chép prompt của tác vụ sang một chat Free mới với dữ liệu giả lập được phép. Không API. Chưa xác minh tính năng native/tài khoản.
5. Lưu JSON phản hồi riêng; chạy checker --candidate. Dù cấu trúc đúng vẫn đối chiếu văn tự do, mức độ, thẩm quyền, nội dung nguồn. Không tự ghép vào bản gốc hoặc xác nhận đã gửi. Người duyệt riêng.
