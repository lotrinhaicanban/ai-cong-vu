# WEB-016D5 — Bốn bài thực hành SK06 trên web
20/12/2026 (+07), bản thử nội bộ. Nền: [Draft PR #54](https://github.com/lotrinhaicanban/ai-cong-vu/pull/54), `84fabce972cab1b806d1b9185bf0d0a52a604a1d`. Chủ dự án đã duyệt D4 và phạm vi D5.

Dùng cùng biên bản giả lập, SHA nguồn và nhãn do người vận hành khai báo, chạy TypeScript trong Worker. Không suy diễn từ lời trong nguồn. Không đổi fixture, core Python, registry tham chiếu, lockfile hoặc bài học. Chỉ mẫu chương trình họp cho nhập 6 giá trị đã duyệt: ngày, giờ bắt đầu/kết thúc và thời lượng ba mục. Ba mẫu còn lại không nhận dữ liệu nhập thêm.

| Bài | Học viên kiểm gì? |
|---|---|
| Lập chương trình họp | Ba mục 10/15/5 phút vừa khung 08:00–08:30. Khung 20 phút báo vượt 10 phút và không gán giờ từng mục; khung 40 phút báo dư 10 phút. Giờ kết thúc không sau giờ bắt đầu thì không tạo bản nháp. |
| Chuẩn bị câu hỏi giao ban | Hỏi về M02 (đề xuất), M05 (chưa xác nhận) và M06 (nơi bàn giao chưa thống nhất), có nguồn đi kèm; không tự trả lời. |
| Theo dõi kết luận và đề xuất | Chỉ M03 vào nhóm đã xác nhận, M02 vẫn là đề xuất; M05/M06 chờ. Không tự nâng cấp trạng thái. |
| Nhắc việc sau họp | Liệt kê câu hỏi và mục giữ lại M05, không biến thành lịch nhắc, việc đã giao hay thông báo đã gửi. |

Sáu mẫu SK06 là các bài thực hành độc lập. Đường chuyển giữa Skill/Office thuộc WEB-016E. Không cài phần mềm, không gửi dữ liệu ra ngoài, không phí AI API. Đóng gói cho bản mặc định vẫn không chứa engine thử nghiệm. Không merge/deploy, giữ main/production và khóa SK04.
