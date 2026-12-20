# WEB-016D6 — Hoàn thiện SK08/SK09 trên web
20/12/2026 (+07) · bản thử nội bộ. Nền: [Draft PR #55](https://github.com/lotrinhaicanban/ai-cong-vu/pull/55), `a67795ad36ff99013d300fb189066e2839fe0f23`. Chủ dự án đã duyệt D5 và sáu mẫu dưới đây.

| Mẫu | Học viên kiểm gì? |
|---|---|
| SK08 effectiveness | So ngày mô phỏng với hai mốc khai báo. C03 nằm trong khoảng 01–31/12 ở hai ngày biên; C05 chưa đủ mốc. Kết quả không xác nhận hiệu lực hay phạm vi áp dụng. |
| SK08 conflict | G01 đặt hai giá trị 2 và 3 cạnh đoạn trích để đối chiếu; G02 còn mục chưa rõ. Không chọn ưu tiên, không kết luận xung đột pháp lý. |
| SK08 questions | Hiện câu hỏi cần xác minh nguồn, phạm vi, ngày, khác biệt và nhận định. Câu hỏi không phải câu trả lời đã được kiểm chứng. |
| SK09 versions | SERIES-C cùng nhãn nhưng hash khai báo khác; giữ cả hai và ghi cần xác nhận, không chọn phiên bản chính thức. |
| SK09 toc | P001/P002 chồng một trang khai báo; P003 giữ nguyên chưa rõ trang cuối; P004 vượt tổng trang khai báo. Không đọc tệp để suy trang. |
| SK09 duplicate | Phân biệt cùng tên khác hash khai báo, trùng hash khai báo và tên gần giống. Không khẳng định byte trùng, không xóa/gộp/đổi tên. |

Các bài độc lập; người học chỉ chỉnh ngày mô phỏng theo allowlist. Worker dùng lại phép tính và fixture đã ghim, mở view đúng hợp đồng Python. Không tìm văn bản thật, không nhận hồ sơ thật, không chuyển dữ liệu liên Skill. Bản mặc định không gói engine pilot. Không thêm dependency hay dùng AI API; không merge/deploy, giữ khóa SK04, main và production.
