# Quy tắc tính SK02 v0.1
Phạm vi: số đếm tài liệu không âm, nguyên, hoàn thành không vượt kế hoạch theo mô hình đào tạo B02/B05. Vượt kế hoạch có thể hợp lệ ở nghiệp vụ khác nhưng cần xác nhận và quy tắc riêng; không tự cắt về kế hoạch. Không áp dụng cho KPI tài chính, tồn kho, lũy kế hoặc tỷ lệ có định nghĩa khác.
| Điều kiện | Còn lại | Tỷ lệ |
|---|---|---|
| Đủ cặp hợp lệ, kế hoạch dương | KH−HT | HT/KH × 100% |
| 0/0 | 0 | Không áp dụng |
| Thiếu một ô | Chưa xác định | Chưa xác định |
| Âm, không nguyên, vượt KH | Chặn tổng hợp | Hỏi xác nhận |
Tổng cột chỉ khi đủ và hợp lệ; tổng tỷ lệ = tổng HT/tổng KH ×100%, không lấy trung bình. Tổng phụ ghi phạm vi. Tổng nguồn không khớp chi tiết: hỏi, không chọn tùy ý. Không cộng dòng tổng, dòng trùng, đơn vị khác hoặc kỳ chồng lấn. Tháng cần bao phủ đủ và xác nhận số phát sinh cộng được. Không làm tròn trung gian; hiển thị 1 chữ số thập phân, nửa lên.
## Excel đối chiếu độc lập
A=Tổ, B=KH, C=HT, D=Còn lại, E=Tỷ lệ. Sau khi xác nhận dòng hợp lệ, D2 =B2-C2; E2 =C2/B2 chỉ nếu B2>0. Nếu thiếu ô, ghi chưa xác định; 0/0 ghi không áp dụng ở E. Không kéo công thức qua dòng lỗi. Với 3 dòng đủ và hợp lệ: B5 =SUM(B2:B4), C5 =SUM(C2:C4), D5 =B5-C5, E5 =C5/B5 nếu B5>0. Định dạng E là % một chữ số thập phân; không nhân 100 lần nữa. SUM bỏ qua ô trống nên kiểm tra đủ từng cột trước khi dùng. Nếu thiếu cột HT, chỉ tổng KH nếu đủ. Máy tính tay: cộng riêng, trừ, chia rồi nhân 100. Đối chiếu từng dòng và tổng với nguồn, không tin lời AI tự xác nhận.
