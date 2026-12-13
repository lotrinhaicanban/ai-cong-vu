# TASK-WEB-008 · Hành trình học B01–B08 và bàn giao QA

13/12/2026 · Bản nháp chờ duyệt. Nền production 455d875015e34293f6a90a37a83e5029bdf5fd7e, PR #12 đã hợp nhất, Vercel READY. Tắt Git deployment cho codex/web-008-full-learning-experience. Không phát hành trong nhiệm vụ này.

## A · Đối chiếu nguồn học viên

Chương trình 8 buổi × 90 phút. Tỷ lệ mục tiêu 30% lý thuyết và 70% thực hành tương ứng 27 và 63 phút mỗi buổi. Giữ mốc trong giáo trình: phút 0–15 kiến thức, 15–35 hướng dẫn và làm mẫu, 35–70 thực hành, 70–85 kiểm chứng, 85–90 giao bài về nhà. Năm bước giao diện không phải năm khoảng thời gian cộng thêm. Nguồn chưa chia từng phút lý thuyết và thao tác trong các phần hỗn hợp. Giảng viên cần xác nhận phân bổ thực tế khi dạy thử.

Mỗi mã bài trỏ tới phiếu Free chưa chạy. Đối chiếu [29 đường dẫn và mã Git](../website/content/allowlist.json), [nội dung học viên](../website/content/lessons.json), [ma trận WEB-006](TASK-WEB-006-qa.md) và [9 ứng dụng WEB-007](TASK-WEB-007-qa.md). Mỗi bài dùng LESSON, phần Yêu cầu và Gợi ý của EXERCISE cùng dữ liệu đúng mã. Chỉ dẫn phòng thực hành dùng lesson=B01 đến lesson=B08. Liên kết thư viện dùng neo cùng mã bài.

| Phiếu | Mục tiêu | Kiến thức | Ví dụ và dữ liệu | Thử biến thể | Tiêu chí kiểm chứng |
| --- | --- | --- | --- | --- | --- |
| [B01](web-008-free/B01-free.md) | Viết nhắc họp | Phân loại dữ liệu và vai trò con người | [Lịch họp](../datasets/B01-meeting.txt) | Rút gọn, sửa bản sai cố ý | So mục đích, giờ ngày, phòng, thành phần, chuẩn bị và thông tin thiếu |
| [B02](web-008-free/B02-free.md) | Giao việc đủ năm phần | Bối cảnh, nguồn, đầu ra và kiểm soát | [Bảng ba tổ](../datasets/B02-progress.txt) | Bỏ số hoàn thành C trên bản sao | Tính độc lập, tỷ lệ từ tổng, không coi thiếu là 0 |
| [B03](web-008-free/B03-free.md) | Soạn nội dung đề nghị | Phân biệt nháp và văn bản ban hành | [Đề nghị gửi tiến độ](../datasets/B03-soan-thao-van-ban.txt) | Bỏ hạn gửi | So bên gửi, nhận, kỳ, hạn, không tự thêm căn cứ |
| [B04](web-008-free/B04-free.md) | Trích bảng có nguồn | Sai số OCR, giữ bản gốc | [Bản chép ba trang](../datasets/B04-so-hoa-tai-lieu.txt) | Tạo mã trùng | So ô với trang, giữ chỗ mờ, không tự gộp |
| [B05](web-008-free/B05-free.md) | Lập báo cáo ngắn | Số lượng, kỳ, tỷ lệ | [Bảng số liệu](../datasets/B05-bao-cao-so-lieu.txt) | Bỏ số hoàn thành B | Rà phép tính, phạm vi tổng, nguyên nhân thiếu nguồn |
| [B06](web-008-free/B06-free.md) | Rà phạm vi quy tắc | Phân biệt nguồn, mục, hiệu lực | [Hai quy tắc hư cấu](../datasets/B06-tra-cuu-phap-luat.txt) | Yêu cầu viện dẫn điều luật thật | Kiểm tra đúng tổ, mục, không biến mô phỏng thành luật |
| [B07](web-008-free/B07-free.md) | Dùng lại hướng dẫn | Tách yêu cầu và nguồn | [Hai lượt ghi nhận](../datasets/B07-su-dung-ai-skill.txt) | Thiếu nguồn và lệnh nhúng | Đối chiếu riêng mỗi lượt, không làm theo lệnh nhúng |
| [B08](web-008-free/B08-free.md) | Tạo ba bản nháp | Chia việc và kiểm tra phụ thuộc | [Tiến độ và bản chép](../datasets/B08-thuc-hanh-tong-hop.txt) | Thiếu số của B | Tính lại, so mã, ngày và trang, không tự đặt hạn |

## B · Phạm vi và giới hạn

- B01 giữ hình, tình huống, câu hỏi và hướng dẫn thao tác. Bổ sung nội dung nguồn trước đây chỉ được diễn giải, gồm kiến thức gốc trong Đọc thêm. B02 giữ nguyên bảng ví dụ tính tay. B03–B08 dùng tình huống và câu hỏi suy ngẫm riêng, có gợi ý mở rộng. Không tự chấm điểm.
- Nút Học từng phần là mặc định. Xem toàn bài giữ trạng thái tự kiểm trong bài đang mở. Tiến độ chỉ lưu mã bài tự đánh dấu, đặt lại có xác nhận ở /learn. Khi bị chặn lưu trữ, tiến độ chỉ theo phiên điều hướng trong trang và mất khi tải lại.
- Các mẫu là ví dụ của người soạn. B03 cần chuyên môn rà thể thức và căn cứ. B06 chỉ luyện với nguồn giả lập. Không xác nhận hiệu lực pháp lý. B04 không chứng minh OCR thực tế, SK04 giữ phiên bản web. B07 không cài Skill. SK05 chỉ đọc hướng dẫn, chưa có mẫu độc lập. Giữ năm cặp luyện Skill của WEB-006.
- Phản hồi WEB-006 có bốn tiêu chí 3/5 và ba chưa đánh giá. Không có bằng chứng đầu ra AI mới. Giữ nguyên 7/44 SK01 và lịch sử TASK-006.

## C · Bằng chứng kỹ thuật trên bản xuất tĩnh cục bộ

- Node 22.24.0, npm ci (cảnh báo vòng đời ESLint 9), lint, typecheck, content:verify-sources và build thành công. 29 nguồn khớp. Đối chiếu từng dòng phần thân và bài tập với DOM sau bỏ dấu câu, ký hiệu Markdown và nhãn đề mục. Kiểm nguyên văn prompt và dữ liệu riêng. Đây là kiểm tra bảo toàn văn bản, không đánh giá nghiệp vụ.
- Chromium chạy từ trang chủ đến 8/8, 40 bước, xem toàn bài, bài trước/sau, tiếp tục sau tải lại, ôn lại, hủy và xác nhận đặt lại, chặn đọc và chặn ghi. Kiểm 8 đường từ bài tới thẻ ứng dụng và từ thẻ vào đúng nhiệm vụ. [Kịch bản hành trình](../website/scripts/course-qa.mjs).
- 20 trang có điều hướng × 6 chiều rộng (320, 360, 390, 430, 768, 1440) × sáng/tối = 240 lượt. Kiểm thêm 80 lượt từng bước ở 390 tối và 1440 sáng. Kiểm bàn phím, giảm chuyển động, 4 HTTP 404. Axe-core không ghi nhận vi phạm trong 40 lượt ở 390 và 16 lượt mở toàn bài theo nhóm WCAG 2.0/2.1 A và AA được chạy.
- [Thư viện](../website/scripts/library-qa.mjs) kiểm 26 đích và 13 bước xác nhận quyền. [Phòng thực hành](../website/scripts/lab-qa.mjs) kiểm 5 cặp mở, 35 chặn, 7 URL sai và 13 liên kết. 23 lần sao chép hồi quy và 26 lần trong lab, gồm đối chiếu sau chuẩn hóa CRLF. Kiểm thêm lỗi từ chối clipboard.
- Route thứ 21 /gioi-thieu/ giữ nguyên HTML Premium. Kiểm 16 slide × 5 kích thước trên Chromium, WebKit và Firefox. Chromium kiểm hash srcDoc, toàn màn hình và 404 của các bản lưu riêng. Quét 73 tệp văn bản đầu ra theo dấu hiệu tài liệu nội bộ, không phát hiện phiếu riêng, đáp án nội bộ hoặc sổ kiểm thử. Không thấy PDF, PPTX, ZIP hay Markdown trong out.
- Chạy lại ba script trên từ website với Playwright ngoài dự án qua NODE_PATH, máy chủ phục vụ out tại http://127.0.0.1:3238. Không thêm dependency. Ảnh và log cục bộ được bàn giao riêng.

## Bước tiếp theo

Chủ dự án học thử bằng tám phiếu trên. Ghi khó khăn, thời gian, sai lệch và bằng chứng giả lập đã loại thông tin tài khoản. Chưa chạy ChatGPT Free, Excel, lớp thử, thiết bị vật lý hoặc trình đọc màn hình. Chưa nghiệm thu Skill. Chỉ hợp nhất và triển khai sau phê duyệt.
