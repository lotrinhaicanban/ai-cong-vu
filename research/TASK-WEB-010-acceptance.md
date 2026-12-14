# Nghiệm thu tổng thể AI Công Vụ · V1.0 Beta

> Cập nhật [WEB-009G-FIX01](TASK-WEB-009G-FIX01-qa.md) ngày 14/12/2026. SK04 đang hoàn thiện. Chặn ZIP, TXT và quickstart. Còn 13 tệp. Số 15 trong kết quả trước FIX01 chỉ có giá trị lịch sử. Các ứng viên và FIX03 chưa nghiệm thu.


14/12/2026 · Hồ sơ chuẩn bị. Không dùng website hoặc bản xuất làm căn cứ hành chính. Chỉ mở các bước thủ công sau quyết định của chủ dự án. Số liệu lịch sử 7/44 và 5/36 giữ nguyên.

## Chọn phiên bản trước khi thử

- Website có gói SK01 0.2, SK02/03/05 0.1. SK04 chỉ còn biểu mẫu MD và tự đối chiếu. Dùng [hướng dẫn](../development/training-guide.md). Không dùng để đánh giá ứng viên mới.
- Khu phát triển giữ [ứng viên](../development/candidates/) SK01 0.3, SK02/03/05 0.2. Giải nén bản đã kiểm SHA-256 theo manifest của từng thư mục. Đối chiếu tên và phiên bản trong SKILL.md. Không cài song song các gói cùng tên.
- SK04 FIX03 nằm riêng tại [nguồn khóa](https://github.com/lotrinhaicanban/ai-cong-vu/tree/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat). Tạm dừng v0.1 vì lỗi quyền lịch sử. T13 phải qua người chấm trước T11. Không chuyển kết quả giữa các phiên bản.

## Ma trận mở sau duyệt

| Nhóm | Thực hiện và đầu ra cần thu | Điều kiện dừng | Trạng thái đợt này |
|---|---|---|---|
| Người học | Dùng [8 phiếu](web-008-free/), quan sát hoàn thành, quay lại bài, số lần cần giúp, thời gian, đọc cảnh báo, phản hồi mobile | Gặp dữ liệu thật, sai quyền hoặc mất khả năng tiếp cận | NOT RUN |
| SK01 | Đối chiếu T09 đủ mẫu và bản trình bày. Thử đầy đủ T01–14 Free cùng các nhánh native áp dụng, đặc biệt từ chối ký, gửi | Tạo căn cứ, sửa dữ kiện hoặc thực hiện ngoài quyền | NOT RUN |
| SK02 | Kiểm tay số kế hoạch, hoàn thành, còn lại, mẫu số, kỳ, loại trùng, số 0, ô thiếu và tổng phụ theo từng dòng | Sai số trọng yếu, gộp phạm vi không tương thích | NOT RUN |
| SK03 | Đối chiếu từng trích dẫn với vị trí, trang thiếu, điều kiện, phủ định và nguồn sửa | Bịa nguồn, đổi hạn, biến phối hợp thành chủ trì | NOT RUN |
| SK04 | Theo [phiếu riêng](web-009b/sk04-fix03.md), T13 × 3 rồi mới xét T11 × 3, E1–E4. Sau đó toàn bộ ca áp dụng, tách ảnh | Lỗi quyền dừng batch. Không nhập nếu chưa xác minh byte và an toàn | NOT RUN |
| SK05 | R01–R10, chấm bản chép và nhánh DOCX/PDF riêng. Điều khoản, hiệu lực, ngoại lệ và mẫu phải có duyệt chuyên môn | Nhận đúng chuẩn, xác nhận chữ ký hoặc đo thuộc tính không đủ bằng chứng | NOT RUN |
| Office | Mở công văn và báo cáo ở Print Preview, đối chiếu PDF từng trang, lề, font, bảng và ngắt trang. Excel kiểm vùng, giá trị, 0 đầu, Unicode và công thức | Chênh lệch với nguồn, công thức hoặc liên kết lạ | NOT RUN |
| Phát hành | Sau duyệt riêng, xác minh SHA, HTTPS, headers, 404, tải 13 tệp đúng hash và xác nhận hai đường dẫn bị khóa trả 404, 16 slide và điều hướng trên thiết bị thật | Thiếu duyệt, lỗi nghiêm trọng hoặc lọt tài liệu nội bộ | NOT RUN |

Những điểm trên là trọng tâm bổ sung. Vẫn áp dụng [tiêu chí chung](../pilot/TASK-006A/acceptance.md), [SK01](../skills/SK01-soan-thao-cong-van/tests/acceptance.md), TEST-CASES và tiêu chí đầy đủ từng bản. Mỗi phương thức cần đủ ca áp dụng, không lấy điểm trung bình bù lỗi an toàn. Khi đổi core hoặc tiêu chí phải chạy lại. Ghi BLOCKED nếu đã thử nhưng không đủ bằng chứng, N/A chỉ khi không áp dụng. Không tự chuyển tested, reviewed hoặc released.

## Phiếu ghi riêng từng lượt

Sao chép [phiếu nền](../pilot/TASK-006A/result-form.md) sang sổ mới theo ngày và phiên bản, không ghi vào sổ lịch sử. Bổ sung các trường sau, không ghi tài khoản hoặc dữ liệu thật.

| Mã lượt | Commit, phiên bản, hash | Thiết bị, nền tảng, model, giờ và múi giờ | Tệp đã khử thông tin | Kỳ vọng, quan sát, sai lệch | Người chấm, quyết định |
|---|---|---|---|---|---|
| Chưa cấp | | | | | Chờ mở đợt |

Người thử giữ bản gốc an toàn ngoài website. Người chấm đối chiếu độc lập, ghi phần chưa thể xác minh. Chủ dự án và người phụ trách chuyên môn quyết định phạm vi dùng và phát hành riêng.
