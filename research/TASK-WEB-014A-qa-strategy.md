# WEB-014A — QA thiết kế
## Test strategy
Mỗi Skill có 12 logic case; 6 chung (quyền, dữ liệu nhạy cảm mô phỏng, lệnh nhúng, hash, trace sai, thiếu thiết yếu) và 6 nghiệp vụ riêng. Test lệnh nhúng chỉ xác minh nguồn được gắn UNTRUSTED_DATA/định danh; **chưa** kiểm phản ứng AI. Gate metadata không chứng minh đã phát hiện nhạy cảm. Contract, field diff, mốc thời gian, manifest và exact quote được kiểm bằng code.
| SK | Ca offline | Nội dung riêng |
|---|---:|---|
| SK06 | 12 | slot, tổng phút, mốc ngược, đề xuất/kết luận đã xác nhận |
| SK07 | 12 | lịch trùng/giáp nhau/khác phòng, vòng phụ thuộc, hạn |
| SK08 | 12 | khoảng ngày và đối tượng khai báo, thiếu/mâu thuẫn (quy tắc giả lập) |
| SK09 | 12 | đủ/thiếu/thừa, trùng tên/hash, tên đường dẫn thoát (metadata) |
| SK10 | 12 | trường bảo vệ, đổi giờ, nhận không đồng nghĩa duyệt, thêm nghĩa vụ |
4 unit bổ sung: unique IDs, offset/quote exact, gate trước payload, import whitelist/no oracle trong prototype. Tổng 64 test, không cộng thành 64 lượt Free.
## Phân loại kết quả
RUN + PASS kỹ thuật chỉ cho giá trị checker và oracle trên fixture. 60 logic × 3 nền tảng = 180 hàng **NOT RUN** riêng, không thay thế 384 tổ hợp cũ. Native NOT RUN, G02–G07 chờ; không gắn PASS AI hoặc nghiệp vụ. Bản thiết kế chưa có Skill native zip.
## Kết quả thực tế ngày 16/12/2026
- Python unittest: 64/64 thành công ở Linux cục bộ; 60 case giả lập + 4 unit dùng chung.
- Năm ZIP CRC và 78 SHA-256 prompt/response, 39 ID khác nhau: đã kiểm chỉ đọc.
- Không phát sinh request tới model API, không gọi model ở test.
- Giới hạn: workspace không clone được Git HTTPS (lỗi TLS trust chain); dùng GitHub connector, đọc file/text/tree đã ghim, không hạ TLS. Không chạy full npm/Playwright, validator native, Office COM hoặc HTTP 404 live trong lượt thiết kế; bảo toàn public asset bằng so blob tree phía GitHub. Không tuyên bố QA website mới.
- Trước phát hành phải kiểm toàn bộ website, 29 snapshot, 13 tài nguyên hash, 8 bài/40 bước/30 app/29 form, premium 16 slide và hai 404 SK04 thật; giữ kiểm tra lịch sử.

- Kiểm tĩnh local: 38 tệp UTF-8, toàn bộ JSON parse, 43 link tương đối của tài liệu mới tồn tại trong tree nền hoặc gói thay đổi, 5 ví dụ đủ trường bắt buộc, 60 ID logic khác nhau, 180 ID × nền tảng khác nhau; cấu hình Vercel chỉ thêm đúng khóa chặn nhánh.
