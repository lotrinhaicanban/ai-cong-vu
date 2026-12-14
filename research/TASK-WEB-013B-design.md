# WEB-013B · Thiết kế SK01 v0.4

Chỉ công văn đề nghị, phối hợp, cung cấp thông tin. Xem [quy tắc](../development/sk01-professional/rules.md), [phiếu nhập](../development/sk01-professional/input.md), [khung đầu ra](../development/sk01-professional/output.md), [kiểm trình bày](../development/sk01-professional/presentation.md) và [checklist](../development/sk01-professional/review.md).

Khi chưa có quyền chỉ hỏi quyền. Chặn dữ liệu nghi nhạy cảm. Nếu thiếu điều thiết yếu hoặc mâu thuẫn, hỏi tối đa ba câu và chưa soạn. Loại công văn có thể nhận diện từ yêu cầu rõ để không đổi dữ kiện đầu vào cũ. Khi đủ điều kiện, tách A sạch khỏi B truy vết, C trường thiếu, D phiếu kiểm và E quyết định cần duyệt. Rà thể thức riêng chỉ trả D và E sau cổng quyền.

[Trình sinh riêng](../development/sk01-professional/generate.py) dùng lại pack của build.py. Lõi chung xuất một lần mỗi SKILL.md và quickstart, 14 lần trong prompt Free. Bộ sinh lịch sử chạy độc lập. Không chỉnh tệp sinh tay. Không đặt tests, phiếu chấm hay trình render vào ZIP.

## Đối chiếu trình bày ngày 14/12/2026

[Công báo Chính phủ](https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-30-2020-nd-cp-30858.htm) ghi ngày ban hành và hiệu lực ban đầu 05/03/2020. [Bản ký Nghị định 30/2020/NĐ-CP](https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/03/30.signed.pdf) Điều 37 trang PDF 19 quy định hiệu lực từ ngày ký. Tham chiếu [hồ sơ pháp lý](../pilot/TASK-006A/legal-review.md) cho Điều 1–2 về phạm vi công tác văn thư và đối tượng, Điều 7–9 về văn bản hành chính, Điều 10–13 về soạn, duyệt, kiểm và ký. Không dùng làm căn cứ nội dung mặc định.

Đã xem trực tiếp Phụ lục I trang PDF 21 và Mẫu 1.5 trang 48. Chọn A4 dọc 210 × 297 mm, lề trên/dưới 22, trái 32, phải 17 mm. Times New Roman Unicode đen, thân 13 pt, căn đều, thụt 10 mm, sau đoạn 6 pt, giãn 1,15 dòng. Trái ghi đơn vị, số chờ cấp và V/v. Phải ghi quốc hiệu 12 đậm, tiêu ngữ 13 đậm, địa danh và ngày để trống. Có Kính gửi, nơi nhận và vùng chờ ký. Không tạo cơ quan chủ quản, ký hiệu, chức vụ, số, danh sách lưu hoặc liên hệ không có nguồn. Header và footer là cảnh báo đào tạo riêng.

[Thuộc tính](https://vbpl.vn/TW/Pages/vbpq-thuoctinh.aspx?ItemID=141142) và [lịch sử](https://vbpl.vn/TW/Pages/vbpq-lichsu.aspx?ItemID=141142) không truy cập được qua công cụ, yêu cầu trực tiếp trang thuộc tính trả HTTP 403. Chưa xác minh đầy đủ sửa đổi, hiệu lực hiện hành và mẫu từng cơ quan. Chưa thẩm định pháp lý.

[Renderer](../development/sk01-professional/letters.py) dùng lại document() của office.py. Chỉ dựng ba bản ghi giả lập cố định. Không phải dịch vụ nhận văn bản tùy ý hoặc công cụ chạy từ Skill. Bản một trang chưa kiểm hành vi phân trang dài.
