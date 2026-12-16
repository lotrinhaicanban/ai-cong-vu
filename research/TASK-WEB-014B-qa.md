# WEB-014B — QA thực tế
16/12/2026 · Linux · Python 3.12.16 · Không model API.

| Kiểm thử | Kết quả |
|---|---|
| 24 logic SK06 + 18 unit kỹ thuật | 42/42 unittest thành công, fixture/mutation |
| Regression nguyên mẫu A | 64/64, không sửa nguồn A |
| Agent Skills metadata | YAML, name/description, metadata, thư mục/đường dẫn kiểm cục bộ theo spec; không phải upstream skills-ref |
| JSON Schema | Draft 2020-12 + format checker trên fixture |
| Sinh 6 tác vụ | 6 thư mục output từ demo.py chạy trên bản sao; MD và prompt từng byte khớp mẫu, SHA manifest khớp |
| Sinh lại mẫu | 6 prompt, 8 tài sản examples, HTML khớp SHA qua 2 lần |
| Candidate ZIP | 5 tệp, 2 lần sinh khớp byte, CRC và byte từng tệp khớp; SHA-256 2f797ceae9d3bde5d9639f9b8307b082c419d3dfd6187f72762c32c88b2bc196 |
| HTML demo | 6 tab/panel, 6 textarea khớp prompt, không external href/src; JS syntax + DOM mock, keyboard, clipboard success/fallback |
| Matrix | 24 logic ID, 72 hàng AI dự kiến khác nhau đều NOT RUN |

## Những cổng đã kiểm
- STOP trước đọc file khi thiếu cờ CLI, STOP sau parse metadata nếu thiếu gate, không tạo thư mục xuất; không echo. Cờ nhạy cảm là khai báo, chưa phát hiện dữ liệu tự động.
- Hash drift, ref sai, quote sai, duplicate IDs/key JSON, điều kiện/chủ thể không có quote, thời lượng bool, mốc giờ ngược, ngày không hợp lệ.
- Agenda exact, underbook, overbook, order-only. Không đổi hạn/tạo lịch qua ngày.
- Đề xuất không thành kết luận; nhãn chưa xác nhận vào unresolved. Handoff thiếu xác nhận/owner/hạn bị giữ, giữ nguyên điều kiện. Không dispatch.
- Prompt theo view; loại ref không gửi. JSON model chỉ gợi ý, cờ phê duyệt bị từ chối; không kiểm ngữ nghĩa. CSV escaping mẫu formula, Markdown escape HTML, JSON nguyên văn, không overwrite.

## Kết quả demo
08:00–08:10 cập nhật, 08:10–08:25 thảo luận, 08:25–08:30 chốt việc. 1 đề xuất, 1 kết luận do người vận hành xác nhận, 1 việc đủ trường đầu vào + 1 giữ lại; điều kiện của việc đủ trường bảo toàn. Một đoạn lệnh nhúng đánh UNTRUSTED_DATA không chuyển quyết định. Không chứng minh AI chống prompt injection; AI chưa chạy.

## Giới hạn và cổng chưa đạt
- Playwright attempt: Chromium wrapper có nhưng /usr/lib/chromium/chromium thiếu, exit 127. Không có kết quả browser thật, không tuyên bố responsive/render/clipboard trên Windows đã đạt. Mock không thay browser. Windows .cmd chưa chạy trên Windows.
- Chưa chạy full repo npm/Playwright, Office Word/Excel/PDF, native ZIP installation, AI thực tế, chuyên môn hoặc pháp lý. Kiểm bảo toàn qua Git tree (blob); không suy lại 252 lượt hiển thị/404 của production trong lượt này.
- Không cài thêm dependency runtime, chỉ Python stdlib. Các thư viện YAML/JSONSchema/Node sẵn có phục vụ QA, không bắt buộc người học. G02–G07 chưa đủ. 72 tổ hợp là kế hoạch prompt/hybrid, không phải 72 prompt tự chứa hay 72 lượt đã chạy. Giữ 180 của A và toàn bộ lịch sử riêng.
- Không gọi paid API, không yêu cầu chủ dự án test Free. Không merge/deploy, bảo toàn production và khóa SK04.
