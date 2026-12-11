# Modern AI Learning

AI Công Vụ dành cho cán bộ và người mới học AI qua công việc hành chính. WEB-005D dùng bề mặt sáng, xanh lam điều hướng, xanh ngọc cho thao tác kiểm chứng và hình vector về công việc số.

## Hai concept

| Concept | Bố cục desktop và mobile | Quyết định |
| --- | --- | --- |
| A · Bàn làm việc số | Tiêu đề, CTA và cảnh bàn làm việc số. Mobile đưa CTA lên trước hình | Chọn cho trang chủ. Minh họa giúp nhìn thấy mối liên hệ giữa AI, văn bản nháp và việc kiểm chứng. |
| B · Lộ trình trực tiếp | Đặt tiến độ và ba chặng cạnh tiêu đề. Mobile xếp thành hai khối | Thông tin hữu ích cho người học quay lại, nhưng làm trang chủ lặp với tổng quan. Dùng tinh thần của B ở /learn. |

Bốn ảnh concept HTML/CSS ở 390/1440 px được lưu trong gói bằng chứng. So với production WEB-005C, A bỏ serif và lớp màu kem. Pixel thực tế được dùng để tinh chỉnh cỡ tiêu đề, khoảng chữ, cách ngắt cụm “phát triển” và độ thoáng của dấu.

## Hệ thống

- Navy #14233C, nền #F5F7FB, surface #FFFFFF, primary #176BEB. Link và nút thường dùng #1556BD, teal văn bản #08786E. Tối dùng nền #101A2A, surface #17263B, chữ #F1F6FF và accent #AACCFF.
- Be Vietnam Pro phủ toàn bộ UI qua next/font/local. 400/500/600/700 và italic 400/700. Tiêu đề dùng khoảng chữ normal và line-height từ 1,22 ở hero. Giữ tiếng Việt UTF-8, lang=vi; snapshot giữ từng byte.
- Khung desktop tối đa 80 rem. Phần văn xuôi trong bài giới hạn 72ch. Mobile là một cột, CTA rộng, điều hướng dưới giữ 44 px và safe-area. Focus rõ; motion theo tùy chọn hệ thống.
- Nút chính nền lam, nút phụ nền bề mặt có viền; card phân cấp theo nội dung. Tiến độ đặt bên CTA trong tổng quan. B01 dùng chế độ tập trung hoặc xem toàn bài, vẫn theo năm bước. Tabs/nút chọn có trạng thái trực quan và aria; accordion dùng hành vi gốc.
- Một bộ icon cục bộ nét 1,7 px với nền cùng màu nhẹ. Hình chính và bảy hình chủ đề dùng hình khối xanh lam, mặt giấy sáng, điểm nhấn xanh ngọc; các màu cảnh báo giữ ý nghĩa. Hình trang trí kế bên văn bản dùng alt rỗng, hình hero có mô tả, kích thước khai báo.
- B02–B08 và Skill dùng hệ chung. Quy tắc nghiệp vụ, ví dụ, dữ liệu, đáp án nội bộ và tiêu chí đánh giá giữ phạm vi trước đó.
