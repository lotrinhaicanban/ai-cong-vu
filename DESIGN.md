# Digital Learning Studio

AI Công Vụ phục vụ cán bộ và người mới học qua tình huống hành chính. Bản sắc lấy từ thao tác đối chiếu một bản nháp: giấy, chữ dễ đọc, khoảng trống cho ghi chú và một hành động chính cho mỗi màn hình.

## Hai concept

| Concept | Cấu trúc | Nhận xét qua ảnh |
| --- | --- | --- |
| A · Bàn làm việc | Nền kem, serif, minh họa gouache chiếm nửa hero, lộ trình theo chặng | Nêu rõ ai học và học việc gì. Ở 390 px, CTA đứng trước ảnh, dễ tìm khi dùng một tay. |
| B · Bảng học | Xanh lạnh, chữ sans, bảng bài đang học cạnh hero | Trạng thái bài dễ quét nhưng trang chủ giống dashboard, lặp thông tin với /learn và thiếu ngữ cảnh nghiệp vụ. |

Chọn A cho trang chủ và B01, giữ ưu điểm của B là bảng tiến độ nhỏ trên /learn. Bốn ảnh concept ở 390/1440 px nằm trong gói bằng chứng. Hero triển khai giữ cảnh báo Beta, thanh điều hướng và CTA hoạt động theo tiến độ.

## Token và quy tắc dùng

- Sáng: nền giấy #f6f3eb, bề mặt #fffdf8, chữ #202c26, tương tác #205d48, điểm nhấn đất #ac7045. Tối: nền #111c18, bề mặt #1a2822, chữ #eff4e9, tương tác #a7ddc0. Focus có màu riêng và viền nhìn thấy được.
- Georgia, Times New Roman và serif hệ thống cho tiêu đề; Segoe UI và system-ui cho nội dung tiếng Việt. Không tải font ngoài. Chữ thân 17 px, tiêu đề thay đổi theo viewport.
- Một cột trên điện thoại, hai cột cho hero và tổng quan khi đủ rộng. Dùng đường phân cách cho danh sách. Chỉ đóng khung khi nhóm nội dung cần đọc như một đơn vị.
- Bộ SVG nét 1,7 px trong Icon là nguồn icon duy nhất. Hình biên tập dùng raster WebP với tông đất và xanh; sơ đồ bài học vẫn là vector có phần giải thích bằng chữ. Không dùng logo hay tài sản của website tham khảo.
- CTA chính có nhãn hành động. Thanh điều hướng dưới giữ mục hiện tại, focus và khoảng safe-area. Chiều cao chạm tối thiểu 44 px ở các điều khiển chính. B01 có nút đổi chế độ và điều hướng bước, tiếp tục dùng được bằng bàn phím.
- Biên tập theo hành động cần làm. Minh họa được nối với một ý học tập. Đưa cảnh báo trước thao tác có rủi ro, giữ nguyên prompt, dữ liệu, ví dụ và tiêu chí nghiệp vụ. Tự kiểm dùng trong phiên.

## Mẫu bố cục

- Trang chủ: cảnh báo → tiêu đề và CTA bên ảnh → số liệu chương trình dạng dải → lựa chọn theo nhu cầu → lộ trình ba chặng.
- Tổng quan: tiêu đề và tiếp tục → tiến độ tự ghi → danh sách bài theo thứ tự, từng hàng có biểu tượng và mục tiêu.
- B01: mục lục → lựa chọn chế độ → Tình huống / Hiểu nhanh / Xem mẫu / Tự làm / Kiểm chứng. Ở chế độ từng phần, phần đang xem và nút bước trước/sau hiển thị, các phần khác giữ trạng thái. Chế độ toàn bài giữ anchor và phần đọc thêm.
