# WEB-014 · Điều kiện chuyển giai đoạn

**READY FOR WEB-014A RESEARCH & DESIGN — ĐÃ ĐƯỢC CHỦ DỰ ÁN CHO PHÉP (16/12/2026).** Kết thúc vòng tối ưu WEB-013, chấp nhận theo dõi nợ DEBT-SK03-001, không yêu cầu FIX03 hay lượt Free mới. Chỉ nghiên cứu/thiết kế và nguyên mẫu QA cô lập; chưa duyệt nghiệp vụ SK06–SK10, chưa cho phép triển khai WEB-014B–F. Đây là quyết định chuyển phạm vi, không phải PASS rubric D03.

**READY FOR PRODUCTION RELEASE — CHƯA ĐỦ ĐIỀU KIỆN.** Chấp thuận phát triển không cấp quyền phát hành. Các Skill chưa nghiệm thu, SK04 giữ khóa. Cần xác minh nghiệp vụ, an toàn, căn cứ, khả năng từng nền tảng, tài sản công khai và duyệt phát hành riêng.

## Thành phần dùng lại

| Thành phần | Cách sử dụng và giới hạn |
|---|---|
| Core và prompt theo việc | Giữ vai trò, cổng quyền và giới hạn thẩm quyền ngắn. Chỉ nạp hướng dẫn cần cho tác vụ. Tách tiêu chí chấm và ví dụ sâu khỏi prompt Free. |
| Source Indexer | Ghim nguồn giả lập, hash, đoạn, trang và phần chưa đọc. Giữ lệnh nhúng dưới dạng dữ liệu. Mã việc tách riêng vị trí. |
| Document Inspector và Evidence Packet | Chỉ nhận mẫu được phép, đo tệp trước khi diễn giải. Dẫn ID, nguồn, vị trí, đơn vị và giới hạn. XML không chứng minh hiển thị. JSON nhập hiện chỉ đối chiếu đúng mẫu G01. |
| Output Contract Checker | Kiểm thành phần theo trạng thái, số liệu, truy vết, cảnh báo quyền. Bảng tự do, phủ định và ý nghĩa vẫn cần người chấm. |
| Generator và registry | Dùng generator và pack hiện có, manifest, hash core, prompt, fixture và ZIP riêng. Thay core tạo DRAFT mới, thay fixture tạo revision. Không kế thừa kết quả. |

## Trình tự lịch sử (điều kiện D03 đã được chủ dự án cho phép hoãn riêng cho WEB-014A)

1. Xác nhận nghiệp vụ, đối tượng, phạm vi, hợp đồng vào và ra, nhánh dừng và người duyệt. Không bắt đầu bằng prompt dài.
2. Xây dữ liệu giả lập chuẩn, đáp án độc lập, cổng quyền, tình huống thiếu quyền, lệnh nhúng và vượt thẩm quyền. Chọn công cụ xác định cho phép tính, cấu trúc và truy vết. AI tập trung diễn giải.
3. QA cấu trúc, hash, fixture, validator, biến thể sai và đối chứng đúng, replay phiên cũ riêng. Bảo toàn phiên gốc, không đưa dữ liệu riêng lên web.
4. Mỗi lượt Free dùng chat mới, đúng prompt, đính kèm đúng nguồn nếu có. Ghi model khi biết, Run ID, hash, thời điểm và giới hạn công cụ. Xuất ZIP, chấm độc lập, dừng khi có lỗi an toàn. Không chuyển kết quả sang Claude, Gemini hay native.
5. Chỉ đề xuất chuyển bước sau khi người phụ trách duyệt D03-FIX02, không còn lỗi an toàn nghiêm trọng chưa xử lý, có giới hạn G01 rõ ràng, QA ổn định, SK04 khóa và production giữ nguyên.

## Nợ cần theo dõi

39 phản hồi NEED REVIEW (19+10+8+1+1; 39 Run ID khác nhau, 78 hash prompt/phản hồi khớp, không phải 39 ca độc lập đã đạt). D03-FIX01 đã xác nhận quyền và phạm vi nhưng dừng vì hiểu “tổng hợp” là một nguồn khác. D03-FIX02 đã chạy Free UI, NEED REVIEW, đủ A–G và hai nhiệm vụ nhưng sai định vị đoạn. Giữ registry lịch sử được ghim; trạng thái mới là ghi nhận nối tiếp ở TASK-WEB-014A-audit.md. G01 còn thiếu bằng chứng hiển thị Word, việc AI thực mở tệp và xác nhận chuyên môn. Quyền truy cập tệp, hạn mức và hành vi trình duyệt có thể thay đổi. T13 0/3, T11 0/3 BLOCKED. Không dùng replay thay phiên Free. Giữ 7/44, 5/36 và FIX03 NOT RUN.

## Quyết định sau một lượt FIX02 (điều kiện lịch sử, thay thế bằng quyết định ở đầu tài liệu)

Nếu người chấm xác nhận đủ rubric, đề xuất chủ dự án cho phép chuyển WEB-014. Nếu vẫn thiếu đầu ra, ghi nợ SK03-D03 và phân tích điều kiện dừng của core khi nguồn đã đủ. Không tự tạo revision hoặc yêu cầu thử tiếp. Có thể xem xét riêng những phần SK06–SK10 không phụ thuộc trích nhiệm vụ hay quy tắc dừng của SK03 sau khi xác định phạm vi và được duyệt. Giữ các phần phụ thuộc ở trạng thái chờ. Không suy ra SK03 đã nghiệm thu.

## Phạm vi WEB-014A

Xem [audit](TASK-WEB-014A-audit.md) và [thiết kế](TASK-WEB-014A-hybrid-architecture.md). Không thay đổi core, fixture hoặc lịch sử đã ghim. Nợ SK03-D03 không được truyền sang Skill mới dưới dạng kết quả đạt. G01 chưa kiểm chứng phân trang Word.

## Quyết định 16/12/2026 — WEB-014B
Chủ dự án duyệt thiết kế WEB-014A và danh mục SK06–SK10; cho phép phát triển riêng SK06 Professional. Không cấp quyền phát hành, không bắt đầu WEB-014C–F, không thay đổi SK04 hoặc cổng T13/T11. Không coi nợ D03, 39 phản hồi NEED REVIEW hay 180 tổ hợp thiết kế là đạt.

## Quyết định 16/12/2026 — WEB-014C
Chủ dự án duyệt kết quả WEB-014B và cho phép riêng SK07 Professional. Không cấp quyền merge/deploy, phát hành, mở SK04 hoặc tự chạy WEB-014D–F. Không kế thừa kết quả AI. D03 giữ nợ; SK06 chỉ nhận việc sau review riêng, không coi review mẫu là xác nhận thật.

## Quyết định 16/12/2026 — WEB-014D
Chủ dự án duyệt kết quả WEB-014C và cho phép riêng SK08 Professional. Không cấp quyền phát hành/merge/deploy, mở SK04, xác minh pháp lý thật hoặc bắt đầu WEB-014E–F. Giữ nợ D03, bằng chứng lịch sử và các ma trận NOT RUN riêng.

## Quyết định 16/12/2026 — WEB-014E
Chủ dự án duyệt WEB-014D và cho phép riêng SK09 Professional. Không cấp quyền merge/deploy/release, mở SK04, đọc file thật/OCR hoặc bắt đầu WEB-014F. Giữ DEBT-SK03-001, lịch sử và ma trận NOT RUN riêng.

## Quyết định 16/12/2026 — WEB-014F
Chủ dự án duyệt kết quả WEB-014E và cho phép riêng SK10 Professional. Không cấp quyền merge/deploy/release, mở SK04, phát hành thông báo hoặc khởi động WEB-015. Giữ DEBT-SK03-001, lịch sử và ma trận NOT RUN riêng.

## Quyết định 16/12/2026 — WEB-015A
Chủ dự án duyệt kết quả WEB-014F, kết thúc phát triển WEB-014 kỹ thuật. Cho phép tổng kiểm kê 10 Skill và nghiên cứu/thiết kế Professional Workspace nội bộ, không cho phép WEB-015B–E/merge/deploy/release hoặc mở SK04. Giữ nợ DEBT-SK03-001, DEBT-SK05-001, 39 NEED REVIEW và lịch sử; không suy nghiệp vụ PASS.
