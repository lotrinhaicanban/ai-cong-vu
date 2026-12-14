# WEB-013C · Thiết kế SK02 v0.3

[Nhập](../development/sk02-professional/input.md) → xác nhận quyền → kiểm kê → chuẩn hóa → chặn lỗi → tính → kiểm độc lập → [A–F](../development/sk02-professional/output.md) → [người duyệt](../development/sk02-professional/checklist.md). Chỉ dùng giả lập trong thử nghiệm. Không phát hành.

## Dữ liệu và công thức

[Fixture](../development/sk02-professional/fixtures.json) ghi đơn vị tính, kỳ, kỳ trước, số tổ dự kiến, tổng báo nguồn và từng dòng. Mỗi mã S là một tổ độc lập, cùng chỉ tiêu số hóa. Kỳ hiện tại và kỳ trước liền kề, tuần bảy ngày hoặc trọn tháng. Không ghép kỳ con tự do. Mỗi nguồn có kế hoạch P, thực hiện D, đúng hạn T và thực hiện kỳ trước H. Mọi tài liệu đã xong trong mẫu có phân loại hạn. Không suy trễ từ số chưa làm.

- Cộng từng cột đủ dữ kiện. Còn lại P − D. Hoàn thành D/P. Tổng phụ chỉ dùng cặp P,D đầy đủ và ghi mã nguồn. Không có cặp thì để chưa xác định.
- Trễ L = D − T. Đúng hạn T/D, trễ L/D. Chênh lệch D − H và độ lớn |D − H|. Tăng trưởng (D − H)/H. Không so khi thiếu kỳ trước hoặc hai kỳ không tương thích.
- Bình quân tỷ lệ tổ có trọng số P bằng tổng tích tỷ lệ chưa làm tròn và P chia tổng P. Bỏ trọng số 0 khỏi tích. Kiểm ngược với tỷ lệ từ tổng. Chia cho 0 không áp dụng, ô trống chưa xác định. Không cộng tỷ lệ. Nhân 100 và làm tròn nửa lên một chữ số ở bước cuối.
- [Engine](../development/sk02-professional/engine.py) dùng Decimal. JSON trong samples ghi công thức, toán hạng, mã nguồn, kết quả, đơn vị và tổng phụ. [Bộ chuẩn viết riêng](../development/sk02-professional/expected.json) theo thứ tự C6:C18 của BAO_CAO. Các số phần trăm ở thang 100. Tuần cộng 50 + 30 + 20 và 40 + 21 + 15. Tháng gồm 18 cặp tổ, mỗi cặp kế hoạch 20 và hoàn thành 16. Tiến độ gồm hai tổ kế hoạch 16 và 24, thực hiện 1 và 19. Phép 1/16 kiểm mốc 6,25% thành 6,3%.

## Tệp đầu ra

DU_LIEU_NGUON chứa dòng giả lập và kiểm dòng. TONG_HOP sở hữu công thức. BAO_CAO liên kết trực tiếp và biểu đồ cột từ B6:C7, trục số lượng bắt đầu từ 0. KIEM_TRA đọc độc lập chênh lệch tổng, không cấp dữ liệu ngược. TRUY_VET chỉ đường về nguồn và phép tính. HUONG_DAN nêu phạm vi. Vàng là số đầu vào, xanh nhạt là tỷ lệ tính, cảnh báo nền đỏ nhạt. Chỉ sử dụng bộ mẫu cố định. Khi thay dữ liệu phải chạy lại engine và dựng lại các tệp. Không suy ra bảng Word tự cập nhật.

[Word](../development/sk02-professional/documents.py) kế thừa WEB-013B. Đối chiếu [Nghị định 30/2020/NĐ-CP, bản ký](https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/03/30.signed.pdf) ngày 14/12/2026, Phụ lục I và Phụ lục III Mẫu 1.4 trang PDF 47 dành cho văn bản có tên loại, gồm báo cáo. A4 dọc, lề trên/dưới 22, trái 32, phải 17 mm, Times New Roman, thân 13 pt. Có tên loại, trích yếu, vùng ký và số chờ duyệt. Không tự đặt người nhận hoặc căn cứ. [Công báo](https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-30-2020-nd-cp-30858.htm) ghi hiệu lực ban đầu 05/03/2020. Giữ [giới hạn xác minh của WEB-013B](TASK-WEB-013B-design.md). Chưa xác minh đầy đủ lịch sử sửa đổi hoặc thẩm định mẫu.
