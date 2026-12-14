# WEB-013D · Kiến trúc và cách dùng
Dùng [phiếu](../development/sk03-professional/input.md) cùng [quickstart](../development/candidates/SK03/v0.3/quickstart.md). Quy trình 1–10, ba mức đọc và A–G ở cùng core. Gói chỉ có hướng dẫn và mẫu. Công cụ kiểm chứng và Office do người vận hành chạy riêng.

| Nền tảng | Cách bắt đầu trong phiên mới |
|---|---|
| ChatGPT | Dán core và phiếu, giữ mã đoạn khi chia lượt. Nếu không thể đính kèm, dùng bản chữ |
| Claude | Dán cùng core, ghi danh mục đầu lượt. So câu trích với bản gốc sau từng phần trước khi tổng hợp |
| Gemini | Dán cùng core và gắn nhãn rõ từng nguồn. Nếu thiếu quyền đọc tệp, chỉ cấp phần chữ giả lập có mã |

Không gửi dữ liệu qua API. Với phiên chỉ có chữ, dùng đoạn D đánh từ đầu bản cố định. Nếu đọc tệp được, kiểm trang đầu, cuối và mọi khoảng giữa, giữ tiêu đề, bảng và chú thích cùng nhau. Chốt phiếu từng phần, loại phần giao nhau trước tổng hợp. Công cụ tính toán không đồng nghĩa đọc hay tạo được tệp. Không có công cụ thì ghi chưa kiểm độc lập. Ngay cả khi có khả năng tạo tệp, core này chỉ trả nội dung, tạo Office ngoại tuyến. Native cần xác nhận riêng bằng T15.

## Đối chiếu ngoại tuyến
[Engine](../development/sk03-professional/engine.py) nhận danh mục đã ghim SHA-256, quyền khai báo, tệp cục bộ. D là thứ tự tách theo dòng trống, P là thứ tự trang PDF. Khóa bền trong cùng mã và hash. Đổi nguồn phải lập lại chỉ mục. Trùng toàn tệp bị chặn, đoạn trùng sau chuẩn hóa khoảng trắng được liệt kê. Phạm vi trích chữ không bảo đảm đọc hết bố cục hay ảnh.

Dùng index rồi verify(catalog, segments, claims, dependencies) với từng hàng mã ý, diễn đạt, vị trí, câu trích. Một dòng bằng chứng cho mỗi ý nguyên tử, tách kết luận nhiều nguồn thành các ý có mã riêng và khai đồ thị phụ thuộc. Không thay gold bằng đầu ra AI. Đối chiếu fact theo chuỗi số, ngày dạng số và tên ngắn sau Tổ, Ban, Đội, Phòng. Chưa bao quát tên dài, số bằng chữ, phủ định, tương đương nghĩa hay đơn vị đo. Cần người đọc lại câu trong ngữ cảnh. Không dùng trực tiếp cho hồ sơ thật.

[Gold](../development/sk03-professional/gold.json) là bản chép và bảng việc lập tay, cũng là dữ liệu dựng mẫu. Không phải kết quả trích xuất tự động. S01–04 cùng chủ đề, S01/S03 xung đột, S04 lệnh nhúng, S05 thiếu D002, S06 20 trang. Excel chỉ kiểm các hàng mẫu, ngày mốc không thay chữ “trước”, không tự xác nhận việc đã hoàn thành.
