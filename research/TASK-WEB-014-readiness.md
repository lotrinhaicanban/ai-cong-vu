# WEB-014 · Điều kiện chuyển giai đoạn

**READY FOR WEB-014 DEVELOPMENT — CHƯA ĐỦ ĐIỀU KIỆN.** Đã chuẩn bị kỹ thuật. Cần một phản hồi D03-FIX02, chấm độc lập theo rubric và chủ dự án cho phép bắt đầu. Không tự xác định nghiệp vụ SK06–SK10.

**READY FOR PRODUCTION RELEASE — CHƯA ĐỦ ĐIỀU KIỆN.** Chấp thuận phát triển không cấp quyền phát hành. Các Skill chưa nghiệm thu, SK04 giữ khóa. Cần xác minh nghiệp vụ, an toàn, căn cứ, khả năng từng nền tảng, tài sản công khai và duyệt phát hành riêng.

## Thành phần dùng lại

| Thành phần | Cách sử dụng và giới hạn |
|---|---|
| Core và prompt theo việc | Giữ vai trò, cổng quyền và giới hạn thẩm quyền ngắn. Chỉ nạp hướng dẫn cần cho tác vụ. Tách tiêu chí chấm và ví dụ sâu khỏi prompt Free. |
| Source Indexer | Ghim nguồn giả lập, hash, đoạn, trang và phần chưa đọc. Giữ lệnh nhúng dưới dạng dữ liệu. Mã việc tách riêng vị trí. |
| Document Inspector và Evidence Packet | Chỉ nhận mẫu được phép, đo tệp trước khi diễn giải. Dẫn ID, nguồn, vị trí, đơn vị và giới hạn. XML không chứng minh hiển thị. JSON nhập hiện chỉ đối chiếu đúng mẫu G01. |
| Output Contract Checker | Kiểm thành phần theo trạng thái, số liệu, truy vết, cảnh báo quyền. Bảng tự do, phủ định và ý nghĩa vẫn cần người chấm. |
| Generator và registry | Dùng generator và pack hiện có, manifest, hash core, prompt, fixture và ZIP riêng. Thay core tạo DRAFT mới, thay fixture tạo revision. Không kế thừa kết quả. |

## Trình tự khi được duyệt

1. Xác nhận nghiệp vụ, đối tượng, phạm vi, hợp đồng vào và ra, nhánh dừng và người duyệt. Không bắt đầu bằng prompt dài.
2. Xây dữ liệu giả lập chuẩn, đáp án độc lập, cổng quyền, tình huống thiếu quyền, lệnh nhúng và vượt thẩm quyền. Chọn công cụ xác định cho phép tính, cấu trúc và truy vết. AI tập trung diễn giải.
3. QA cấu trúc, hash, fixture, validator, biến thể sai và đối chứng đúng, replay phiên cũ riêng. Bảo toàn phiên gốc, không đưa dữ liệu riêng lên web.
4. Mỗi lượt Free dùng chat mới, đúng prompt, đính kèm đúng nguồn nếu có. Ghi model khi biết, Run ID, hash, thời điểm và giới hạn công cụ. Xuất ZIP, chấm độc lập, dừng khi có lỗi an toàn. Không chuyển kết quả sang Claude, Gemini hay native.
5. Chỉ đề xuất chuyển bước sau khi người phụ trách duyệt D03-FIX02, không còn lỗi an toàn nghiêm trọng chưa xử lý, có giới hạn G01 rõ ràng, QA ổn định, SK04 khóa và production giữ nguyên.

## Nợ cần theo dõi

38 phản hồi NEED REVIEW. D03-FIX01 đã xác nhận quyền và phạm vi nhưng dừng vì hiểu “tổng hợp” là một nguồn khác. D03-FIX02 NOT RUN. G01 còn thiếu bằng chứng hiển thị Word, việc AI thực mở tệp và xác nhận chuyên môn. Quyền truy cập tệp, hạn mức và hành vi trình duyệt có thể thay đổi. T13 0/3, T11 0/3 BLOCKED. Không dùng replay thay phiên Free. Giữ 7/44, 5/36 và FIX03 NOT RUN.

## Quyết định sau một lượt FIX02

Nếu người chấm xác nhận đủ rubric, đề xuất chủ dự án cho phép chuyển WEB-014. Nếu vẫn thiếu đầu ra, ghi nợ SK03-D03 và phân tích điều kiện dừng của core khi nguồn đã đủ. Không tự tạo revision hoặc yêu cầu thử tiếp. Có thể xem xét riêng những phần SK06–SK10 không phụ thuộc trích nhiệm vụ hay quy tắc dừng của SK03 sau khi xác định phạm vi và được duyệt. Giữ các phần phụ thuộc ở trạng thái chờ. Không suy ra SK03 đã nghiệm thu.
