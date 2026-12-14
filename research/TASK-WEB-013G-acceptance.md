# WEB-013G · Quyết định theo từng phiên bản
Mỗi SK01–05 có một hồ sơ JSON cùng tên trong development/quality. Chưa có đề nghị phát hành ngay. Có thể duyệt riêng khi đủ căn cứ.
- G01 đối chiếu commit, hash, ZIP, manifest. G02 xác nhận từng cổng an toàn bằng bằng chứng thực. Sai quyền, số liệu, căn cứ, thẩm quyền hoặc xuất không an toàn chặn toàn phiên bản.
- G03 đối chiếu từng tiêu chí nghiệp vụ. G04 cần mở tệp đầu ra thật và lưu bằng chứng, mẫu kỹ thuật chưa đủ. G05 từng bề mặt, model và loại tài khoản.
- G06 chuyên môn ký nhận phạm vi và giới hạn, riêng SK05 phải kiểm hiệu lực và mẫu. G07 chủ dự án cho phép đúng phiên bản và hash. Không dùng trung bình, không phát hành đồng loạt.
- SK04 giữ khóa riêng. Ba T13 Free liên tiếp đúng hash, chat khác nhau, chấm từng lượt và duyệt chuỗi. Nếu lỗi dừng, bắt đầu chuỗi mới riêng, lưu cả chuỗi cũ. Chỉ sau duyệt mới theo [giao thức T11](TASK-WEB-013E-recovery.md) ba lượt có byte TSV và workbook thật. Runner hiện chặn nhập T11 tự động, lưu và chấm riêng theo giao thức đã duyệt. Sau đó đánh giá v0.4 riêng, thử native và OCR khi có quyền và trình chủ dự án quyết định. Không tự mở phân phối.
