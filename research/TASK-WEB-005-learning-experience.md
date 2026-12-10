# WEB-005 — Đặc tả trải nghiệm học tập

Định hướng đã duyệt. Chi tiết dưới đây đề xuất để chủ dự án duyệt triển khai. Dành cho cán bộ mới bắt đầu dùng AI trong công việc. Phong cách Modern Gov Learning kế thừa navy, xanh ngọc, nền sáng và tối, chữ tiếng Việt dễ đọc và nhãn Beta.

## Điểm vào và tiến độ

- Dùng trang /learn làm tổng quan để giữ các URL hiện có. Hiển thị 8 bài theo thứ tự B01–B08, mục tiêu một câu, thời lượng 90 phút, trạng thái hoàn thành và tổng x/8. Mỗi thẻ dẫn thẳng vào bài.
- Chưa có bài hoàn thành: hiển thị **Bắt đầu học**, mở B01. Với 1–7 bài hoàn thành: hiển thị **Tiếp tục học**, mở bài chưa hoàn thành đầu tiên theo thứ tự. Khi đủ 8/8: hiển thị **Ôn lại giáo trình** dẫn đến danh sách. Đánh dấu và bỏ đánh dấu có thể đảo ngược, tự kiểm không tự đổi trạng thái.
- Tiến độ cục bộ tái dùng danh sách mã bài đã hoàn thành. Xử lý trình duyệt chặn lưu trữ bằng trạng thái trong phiên; không lưu nội dung, prompt hay dữ liệu thực hành. Không tài khoản, máy chủ hay đồng bộ giữa thiết bị.

## Bài học và microlearning

Giữ 8 buổi × 90 phút. Dùng 27 phút giới thiệu/kiến thức và 63 phút cho làm mẫu có thao tác, thực hành, bài tập và tự kiểm, đối chiếu với kế hoạch buổi học trước khi biên tập. Chia nội dung thành đơn vị đọc ngắn, mỗi đơn vị có một mục tiêu quan sát được. Phân biệt thời gian đọc đơn vị với thời lượng buổi học.

| Khối | Yêu cầu giao diện và nội dung |
| --- | --- |
| Mục tiêu | Một đầu ra quan sát được, điều kiện đầu vào, mốc thời gian và mục lục rút gọn |
| Kiến thức cốt lõi | Thẻ ngắn, mỗi thẻ một ý; nêu điều kiện và giới hạn ngay nơi sử dụng |
| Ví dụ | Giả lập và có nhãn, giữ dữ kiện nguồn; mỗi ví dụ gắn với một quyết định hoặc thao tác |
| Thực hành | Các bước có thứ tự, dữ liệu/prompt đã duyệt cho website, sao chép nguyên văn, đối chiếu đầu ra |
| Bài tập | Yêu cầu và gợi ý dành cho học viên; người học tạo đầu ra của mình và kiểm theo tiêu chí |
| Tự kiểm | Checklist thao tác và an toàn; cuối bài có điều hướng trước/sau và nút đánh dấu hoàn thành |
| Đọc thêm | Accordion cho giải thích chuyên sâu và dẫn nguồn. Điều kiện pháp lý, an toàn, dữ kiện và tiêu chí bắt buộc luôn hiện ở bước liên quan |

Triển khai theo hướng mobile-first. Ở 390 px, mỗi khối dùng một cột, mục lục có thể thu gọn bằng điều khiển gốc, nút chính dễ chạm, focus thấy rõ và không cuộn ngang toàn trang. Từ 768 px có thể đặt mục lục cạnh bài nếu đủ chỗ. Tôn trọng chế độ sáng/tối và reduced motion. Giữ liên kết sâu đến nội dung và đường dẫn từng bài.

## Tiêu chí nghiệm thu WEB-005

1. Với kho lưu trữ rỗng, nút chính mở B01. Với tập hoàn thành không liên tục, nút mở bài chưa hoàn thành đầu tiên. Với 8/8, thao tác ôn lại dẫn đến giáo trình. Reload và lưu trữ bị chặn đều có hành vi xác định.
2. Khung bài mẫu hiển thị đủ các khối, mở đóng được nội dung chuyên sâu bằng bàn phím, và có mục tiêu, ví dụ, thao tác, tiêu chí tự kiểm. Tất cả 8 URL bài học tiếp tục hoạt động; đồng bộ biên tập đủ 8 bài được kiểm ở WEB-008.
3. Đối chiếu nội dung bài mẫu với snapshot: giữ đúng dữ kiện, prompt, an toàn, pháp lý và tiêu chí nghiệp vụ; quyền công bố và duyệt chuyên môn được kiểm riêng. Không xuất đáp án, giáo án hoặc dữ liệu nội bộ.
4. Kiểm ở 390, 768 và 1440 px, cả sáng và tối. Thử bằng bàn phím, focus, reduced motion, tiến độ, chuyển bài, sao chép nguyên văn và lỗi clipboard. Lint, typecheck, static build, kiểm tra snapshot và HTTP 404 đều chạy trước bàn giao.
5. Nghiệm thu cùng người dùng mục tiêu: bắt đầu hoặc tiếp tục bài, tìm mục tiêu, thực hành với dữ liệu giả lập, tự kiểm và xác định bài tiếp theo. Ghi quan sát và lỗi; kiểm thử kỹ thuật là một phần bằng chứng.

WEB-005 triển khai tổng quan và khung trình bày với bài mẫu sau duyệt. WEB-006 xử lý phòng thực hành, WEB-007 xử lý thư viện ứng dụng, WEB-008 hoàn thiện trải nghiệm đủ 8 bài. Phê duyệt phát hành là bước riêng.
