# WEB-014A — Lựa chọn phạm vi SK06–SK10
Bản đề xuất thiết kế, chưa duyệt danh mục chính thức.
## Ma trận quyết định
Điểm 1–5, đánh giá định tính theo yêu cầu học viên, catalog và khả năng khả thi; không phải khảo sát tần suất. Trọng số lần lượt 25/20/20/15/10/10 (hữu ích, tần suất, offline, khác biệt, Free, an toàn). Điểm tổng có thể tái lập: cộng điểm × trọng số /100.
| Nhóm | Hữu ích | Tần suất | Offline | Khác biệt | Free | An toàn | Điểm/5 | Đề xuất |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Họp, biên bản | 5 | 5 | 4 | 4 | 5 | 4 | 4.55 | SK06 |
| Kế hoạch, theo dõi | 5 | 5 | 5 | 4 | 5 | 4 | 4.75 | SK07 |
| Tra cứu quy định có nguồn | 5 | 4 | 3 | 5 | 4 | 3 | 4.10 | SK08, gate pháp lý |
| Hồ sơ và bàn giao | 5 | 4 | 5 | 4 | 5 | 4 | 4.55 | SK09, không OCR |
| Giao tiếp nội bộ | 4 | 5 | 4 | 4 | 5 | 4 | 4.30 | SK10 |
| OCR tự động | 4 | 3 | 2 | 1 | 2 | 1 | 2.45 | Loại, SK04 khóa |
| Phân tích số liệu chuyên sâu | 4 | 3 | 5 | 1 | 4 | 4 | 3.55 | Gộp SK02, không mở Skill mới |
Định tính không quyết định thứ tự rollout; giữ ID và trình tự đã đề xuất. SK06 được ưu tiên vì người học từng đề nghị ví dụ giao ban, SK07 có lõi thời gian xác định, SK08 rủi ro cao nên chỉ nguồn được phép.

## Vai trò 10 Skill và chuyển tiếp
| Skill | Đầu vào chính | Sản phẩm | Ranh giới / handoff |
|---|---|---|---|
| SK01 | Dữ kiện đã xác nhận | Công văn nháp | Nhận yêu cầu chính thức từ SK10; SK05 rà thể thức |
| SK02 | Bảng số liệu/kỳ | Báo cáo, phép tính | Nhận snapshot tiến độ từ SK07; không sửa số nguồn |
| SK03 | Văn bản nguồn | Tóm tắt và trích việc | Nợ D03; không tự chấp nhận việc trích chưa duyệt |
| SK04 | Ảnh/bản scan | Khóa | Không cho Skill khác thay thế OCR, T13/T11 giữ khóa |
| SK05 | DOCX/PDF, bằng chứng | Phiếu rà thể thức | Không duyệt pháp lý, không khẳng định visual từ XML |
| SK06 | Ghi chú họp, lịch giả lập | Agenda/biên bản dự thảo | Tách ý kiến/quyết nghị; chỉ gửi nhiệm vụ người duyệt cho SK07 |
| SK07 | Nhiệm vụ đã xác nhận | Kế hoạch, bảng theo dõi | Không trích lại raw, không tự giao/đổi hạn; gửi số tổng cho SK02 |
| SK08 | Câu hỏi và trích dẫn đã xác minh | Bảng đối chiếu căn cứ | Không duyệt pháp lý; chuyển SK01/SK05 căn cứ do người duyệt |
| SK09 | Danh mục tệp và metadata có sẵn | Checklist, đối chiếu, bàn giao nháp | Không đọc scan, không xác nhận tính chính thức/lưu trữ |
| SK10 | Dữ kiện giao tiếp xác nhận | Thư, nhắc, FAQ nội bộ | Không gửi tự động; công văn/thông báo chính thức về SK01 |

## Ánh xạ đủ 30 ứng dụng (đề xuất training mapping, không đổi website)
UD01→SK10; UD02→SK01; UD03→SK02; UD04→SK04 khóa; UD05→SK02; UD06→SK03; UD07→SK08; UD08→SK02/SK09/SK01 dự thảo theo dữ liệu được phép; UD09→SK05; UD10/11/12/13/14→SK10; UD15/16/17→SK02; UD18/19/21/23→SK09 (metadata); UD20→SK03; UD22/28/29→SK07; UD24/25→SK08; UD26/27/30→SK06. Không suy đã tích hợp hoặc đã test.
B01 an toàn và giao ban; B02 giao nhiệm vụ; B03 SK01/SK10; B04 chỉ metadata SK09, SK04 vẫn khóa; B05 SK02/SK07; B06 SK08 kiểm nguồn; B07 kỹ năng sử dụng prompt; B08 phối hợp. Không thay 8 buổi × 90 phút hay 40 bước.
