# WEB-013H · QA 14/12/2026
Python SDK 3.68.0, tiktoken 0.14.0. Không gửi API. Chạy kiểm G trước H. Kiểm 128 hàng bằng JSON và workbook, số nhóm và dự phòng theo Word. Excel 16.0 tính lại 7 sheet bổ sung. Word 16.0 xuất và xem ảnh render cả 2 trang. Sửa tham chiếu sheet cũ, kiểu số workbook, biến đường dẫn Word và lỗi Windows giữ kết nối SQLite sau thoát.

7 nhóm unittest ngoại tuyến trong test_runner.py, gồm chặn mạng khi dry-run, hash và phiên bản sai, thiếu khối, ID trùng, hết hạn, đảo thứ tự, thiếu kết quả, retry trùng, timeout sau gửi, không có key, giá và ngân sách sai, phân tách mock/Free/API, chặn SK04. Dùng mock tạm, không ghi nhận vào thống kê thật. Chromium 390 và 1440 kiểm danh sách 58 prompt Free, xuất phiếu giả lập và lọc đủ 20 ca khóa. Không yêu cầu HTTP trong thử dashboard. Chỉ thử schema và chỉ dẫn nhúng giả lập, chưa kiểm độ bền model thật.

Website chạy content:verify-sources, build, course, toolkit, library, multi-ai, beta. 29 nguồn, 82 tệp xuất, 13 tài nguyên hash đúng, 8 bài/40 bước, 30 ứng dụng, 29 biểu mẫu × 3 thao tác, 252 lượt render, 166 liên kết, 16 slide. Hai 404 và không thấy các dấu hiệu SK04, API key hoặc Quality Center đã quét. Không thay website ngoài vercel.json.

T01/R01 và T02/R01 là ghi nhận từ chủ dự án, chưa có nguyên văn trong bộ đã kiểm. Không thay số lịch sử hay bổ sung PASS. Cả 60 tổ hợp SK04 v0.4 vẫn NOT RUN. T13 0/3, T11 khóa.
