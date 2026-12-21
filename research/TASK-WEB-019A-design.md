# WEB-019A — Giáo trình ngắn hơn, phạm vi phát hành hẹp
21/12/2026 (+07) · bản đề xuất từ production `a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2`.

## Vì sao làm
Người học muốn bớt chữ và biết tiếp theo phải làm gì. Ở phiên thử Windows, chủ dự án báo đã chạy được bản thử cục bộ; không dùng báo cáo đó để suy luận đã thử khôi phục, Office native hay học độc lập. Đây là thay đổi giáo trình riêng, không phải phát hành Workspace.

## Thay đổi
- Trang giáo trình nêu ba chặng: B01–B02 làm quen, B03–B07 thực hành, B08 tổng hợp. Mỗi bài có một đầu ra và nút vào thẳng Tự làm.
- Giữ năm bước. Mỗi bước nhìn thấy một việc trọng tâm. Bước Xem mẫu có một ví dụ ngắn dựa trên mẫu đã ghim và nút mở ví dụ đầy đủ; không thêm đáp án bài tập, dữ kiện thật hoặc căn cứ pháp lý.
- Ở Tự làm, nhắc quyền về dữ liệu ở ngay nơi thao tác, chọn AI tại đây, giữ nguyên nút sao chép và mẫu. Kiểm chứng vẫn có câu hỏi, checklist và chỉ người học đánh dấu xong.
- Trên điện thoại dùng dãy năm nút ngắn với tên truy cập bàn phím, giữ mốc và xác định bước hiện tại. Toàn bài mở phần nguồn chính; hướng dẫn/hints tùy chọn vẫn có thể mở riêng. Nội dung gốc, bài tập, prompt, mẫu, tiến độ và Phòng thực hành hiện tại không đổi.
- Không mang `/workspace/`, 30 tác vụ ứng viên, 3 luồng thử, xuất Office, hồ sơ UAT hay nhánh stack sang candidate. Không dependency hay AI API.

## Tham khảo và cách áp dụng
- [GOV.UK: viết rõ](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/clear-language/): dùng câu ngắn, chủ động; đặt hành động ngay đầu bước.
- [GOV.UK: Details](https://design-system.service.gov.uk/components/details/): thu gọn phần chỉ cần khi tra sâu, không giấu điều cần làm hoặc cảnh báo tại bước đang thao tác.
- [W3C: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow): kiểm lại ở 320 CSS px và một ca zoom. Đây là kiểm phạm vi nhỏ, không phải chứng nhận WCAG.
