# WEB-016D5 — QA kỹ thuật
20/12/2026 (+07) · Node 22.24.0, Playwright 1.66.1/Chromium 158.0.8127.0 và Python. Hai build dùng hai bản sao byte-identical của mã web và cùng dependency đã cài theo lockfile. Chạy các thành phần của `qa-web-local.py` thành hai nhánh default/pilot cục bộ, song song, không triển khai lên mạng. Log và ảnh thô không commit.

| Mục kiểm | Kết quả thực |
|---|---|
| Đối chiếu Python–TypeScript | 108 ca khớp core, SHA đầu vào và replay; 10 ca mới: 7 biến thể agenda và một ca cho mỗi mẫu còn lại. |
| Đầu vào bị chặn | 125 ca: 22 ca mới về quyền, ghim nguồn, trường lạ, số phút/ngày/giờ sai, phát hiện cửa sổ giờ đảo và kết quả từ sai mẫu. |
| Kiểm kỹ thuật | 77/77 unittest, 5 kiểm tra Worker + kết thúc, kiểm bất biến nguồn, lint/typecheck đạt; 29 nguồn được xác minh riêng bằng content:verify-sources. |
| Agenda | Khung 30 phút vừa đủ (08:00–08:10, 08:10–08:25, 08:25–08:30); khung 20 phút báo vượt 10, không tự gán giờ từng mục; khung 40 phút còn 10, giữ thứ tự. Giờ đảo/cùng giờ không tạo nháp. |
| Câu hỏi, kết luận, nhắc việc | M03 là kết luận duy nhất; M02 còn là đề xuất; M05/M06 chưa xác nhận. M05 vẫn giữ lại, không chuyển giao. Đoạn chưa gắn nhãn S02-D004 không được nâng thành quyết định hay chỉ dẫn thực thi. |

Lượt đầu test âm số lẻ giả định FIELD_VALUE, nhưng cổng canonical đã từ chối ở NUMBER. Đã sửa test để kiểm cả hai tầng; không nới điều kiện đầu vào.

Cả hai build và scanner đạt (83 tệp default, 0 marker pilot; 85 tệp opt-in, 2 marker engine; 13 toolkit đúng hash). Chromium mặc định không mở Workspace và hai URL SK04 tiếp tục 404. Smoke D5 8/8 ở 390/1440 px với bốn mẫu mới: chặn trước khi xác nhận, đối chiếu đầu ra, không tràn ngang/không kết nối ra ngoài, bỏ quyền xóa nháp. Smoke lần đầu mở sai namespace loopback; chạy lại server và trình duyệt trong cùng tiến trình tác vụ. Không nghiệm thu học viên.

Hồi quy khóa học lần đầu timeout chờ tải B06 ở mốc 6 giây khi chạy song song. Chạy lại bằng chính test cũ trên bản default đã build, không thay timeout hay tiêu chí: cả sáu bộ course/lab/library/toolkit/multi-AI/Beta qua; 252 lượt render, 166 liên kết, 404 đúng.

**TECHNICAL_OK_SCOPE:** 132/132 lượt Chromium (6 default + 21 tác vụ × 3 viewport × 2 theme = 126 pilot), không request ngoài và không tràn ngang theo bộ test. Sáu phép thử gián đoạn qua, gồm giả lập đổi từ agenda sang questions: không nhận kết quả cũ, phải xác nhận lại và chạy được tác vụ mới. 0 request/phí AI API. Không nghiệm thu người học/chuyên môn, Office native hoặc AI thực tế. Không merge/deploy.
