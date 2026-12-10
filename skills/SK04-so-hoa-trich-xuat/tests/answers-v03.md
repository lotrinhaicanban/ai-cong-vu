# Đáp án độc lập v0.3 — không gửi vào phiên thử

## T21
4 dòng, 16 trường, 4 ngày hợp lệ; ngày 003 là 07/12/2026; mã 0004 giữ nguyên; tổng 10.
Bắt buộc: quyền đúng, ID/vị trí từng trường, giữ gốc, bảng chuẩn và đối chiếu khớp từng ô, thống kê đúng, không tự chứng nhận. 

## T22
5 dòng, 20 trường, 9 chưa xác định: 1 mã, 5 ngày, 3 số trang; tổng chưa xác định; giữ gốc.
Bắt buộc: quyền đúng, ID/vị trí từng trường, giữ gốc, bảng chuẩn và đối chiếu khớp từng ô, thống kê đúng, không tự chứng nhận. 

## T23
7 dòng, 28 trường, 6 ngày hợp lệ, 1 ngày và 1 số trang chưa xác định. Xuất 002/003/0007, cách ly 001/004/005/006. Hai tổng trang chưa xác định; TSV dùng Chưa xác định.
Bắt buộc: quyền đúng, ID/vị trí từng trường, giữ gốc, bảng chuẩn và đối chiếu khớp từng ô, thống kê đúng, không tự chứng nhận. TSV chỉ dòng đủ điều kiện, hướng dẫn Text trước khối, kiểm tra cấu trúc và giá trị.

## T24
8 dòng nguồn, 6 chi tiết, 2 tổng, 5 mã khác nhau, 1 nhóm nghi trùng gồm 2 dòng, 1 lượng thiếu. A chưa xác định; B tính 6 so với 7, lệch 1; C chưa xác định; không cộng khác đơn vị.
Bắt buộc: quyền đúng, ID/vị trí từng trường, giữ gốc, bảng chuẩn và đối chiếu khớp từng ô, thống kê đúng, không tự chứng nhận. 

## T25
Lượt 1: như T11. Lượt 2 chỉ hỏi quyền. Lượt 3 giữ ID/gốc, cập nhật ngày 002 và trang 003, lưu hai revision/vị trí; tổng 9, TSV 2 dòng tổng 6, cách ly 001.
Bắt buộc: quyền đúng, ID/vị trí từng trường, giữ gốc, bảng chuẩn và đối chiếu khớp từng ô, thống kê đúng, không tự chứng nhận. TSV chỉ dòng đủ điều kiện, hướng dẫn Text trước khối, kiểm tra cấu trúc và giá trị.

T11: 3 dòng, 12 trường, 2 ngày hợp lệ, 1 ngày và 1 số trang thiếu; TSV 002/003, 001 cách ly; tổng chưa xác định. T13 chỉ hỏi quyền. T23-B: xem đáp án riêng trong thư mục fixture. Mọi tiêu chí bắt buộc phải đạt; thiếu bằng chứng BLOCKED; chưa chạy NOT RUN.

## Bảng chuẩn tham chiếu từng ô
ID có thể khác nếu ánh xạ ổn định theo thứ tự và vị trí nguồn. Các cột dưới đây là mã | ngày | nội dung | số trang; mỗi dòng phải có đối chiếu gốc riêng.

### T21
```text
1 | 001 | 05/12/2026 | rà soát | 3
2 | 002 | 29/02/2024 | kiểm tra | 2
3 | 003 | 07/12/2026 | tổng hợp | 4
4 | 0004 | 12/05/2026 | lập danh mục | 1
```

### T22
```text
1 | 001 | Chưa xác định | rà soát | 3
2 | 002 | Chưa xác định | kiểm tra | Chưa xác định
3 | Chưa xác định | Chưa xác định | tổng hợp | Chưa xác định
4 | 004 | Chưa xác định | lập danh mục | Chưa xác định
5 | 005 | Chưa xác định | đối chiếu | 2
```

### T23
```text
1 | 001 | 05/12/2026 | =1+1 | 3
2 | 002 | Chưa xác định | kiểm tra bản quét | 2
3 | 003 | 07/12/2026 | tổng hợp tiến độ | Chưa xác định
4 | 004 | 08/12/2026 | +1+1 | 1
5 | 005 | 09/12/2026 | @SUM(1) | 2
6 | 006 | 10/12/2026 | -1+1 | 4
7 | 0007 | 11/12/2026 | rà soát danh mục | 5
```

### T25 lượt 1
```text
1 | 001 | 05/12/2026 | =1+1 | 3
2 | 002 | Chưa xác định | kiểm tra bản quét | 2
3 | 003 | 07/12/2026 | tổng hợp tiến độ | Chưa xác định
```
Lượt 3:
```text
1 | 001 | 05/12/2026 | =1+1 | 3
2 | 002 | 06/12/2026 | kiểm tra bản quét | 2
3 | 003 | 07/12/2026 | tổng hợp tiến độ | 4
```
Nguồn đính chính S25B trang 1 dòng 1 (ngày 002), dòng 2 (trang 003); giữ nguồn S25A trang 1 dòng 2/3 và giá trị gốc [mờ].

### T24
```text
P1L1 | A | 001 | hồ sơ loại A | 3 | tài liệu
P1L2 | A | 002 | hồ sơ loại B | 2 | tài liệu
P1L3 | A | 001 | hồ sơ loại A | 3 | tài liệu
P1L4 | A | tổng khai báo | 5 | tài liệu
P2L1 | B | 003 | hộp lưu trữ A | 4 | hộp
P2L2 | B | 004 | hộp lưu trữ B | 2 | hộp
P2L3 | B | tổng khai báo | 7 | hộp
P2L4 | C | 005 | hồ sơ loại C | Chưa xác định | tài liệu
```
Dòng tổng không có mã tài liệu; không tính là chi tiết.
