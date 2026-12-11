# TASK-WEB-005D — Nghiên cứu và nguồn tài sản

## Font

Đối chiếu [Be Vietnam Pro upstream](https://github.com/bettergui/BeVietnamPro), [Google Fonts](https://fonts.google.com/specimen/Be+Vietnam+Pro) và [Fontsource](https://fontsource.org/fonts/be-vietnam-pro/use). Kiểm tra gói Fontsource 5.3.1, metadata v12, có ba subset. Chọn [TTF chính thức đầy đủ](https://github.com/google/fonts/tree/beb9d301cb48781efa4443109be639bd0615ab8c/ofl/bevietnampro) để giữ Latin, Latin Extended và tiếng Việt trong mỗi weight, kể cả dấu U+0302, U+0306 và U+031B cần cho NFD.

TTF ghi Version 1.002. Chuyển nén WOFF2 bằng FontTools/Brotli ở môi trường kiểm thử, giữ cmap, GSUB và GPOS. Sáu tệp 400/500/600/700 thường, 400/700 nghiêng, tổng 239.540 byte. next/font/local xuất URL có hash trên cùng origin, không gọi Google Fonts khi chạy và không preload cả sáu tệp. Tác giả Be Vietnam Pro Project Authors. [SIL OFL 1.1 và thông báo bản quyền](../website/app/fonts/OFL.txt) đi kèm bản nguồn. Không phân phối tệp Arial hoặc font hệ thống.

## Skill thiết kế

Rà lại [hồ sơ WEB-005C](TASK-WEB-005C-design-research.md) cùng các bản đã ghim. Dùng chỉ dẫn bằng tay cho phân cấp, phản hồi, focus và so ảnh thật. Frontend Design c82f95b (Apache-2.0), UI UX Pro Max 95b29e8 (MIT), Impeccable bc91dce / package 4.13.8 (Apache-2.0), Vercel Web Design Guidelines 1.1.0 tại 5a37a63 (README repo ghi MIT). Taste Skill 2.5.1 tại 952435f (MIT) dùng để đối chiếu, không chạy. Các runner và installer không tham gia build hoặc QA. Giữ phân biệt các công cụ này với năm Skill nghiệp vụ.

## Component và tương thích

| Tham khảo | Mốc và giấy phép | Đối chiếu áp dụng |
| --- | --- | --- |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | c666d3c, CLI 4.24.1 theo release API, MIT | Chọn cách tổ chức token và trạng thái button; registry/CLI không cần cho CSS hiện có. |
| [Magic UI](https://github.com/magicuidesign/magicui) | 56da040, MIT, không thấy latest release qua API | So sánh CTA và hiệu ứng. Giữ reduced motion và tránh đưa animation mới vào bước học. |
| [Aceternity UI](https://github.com/aceternity/aceternity-ui) | URL kho trả 404 khi kiểm; phiên bản và giấy phép không xác minh | Không dùng component hoặc mã. |
| [Origin UI](https://github.com/origin-space/originui) | 30e2d2b, MIT; kho đã chuyển sang coss.com/ui, không thấy latest release qua API | Rà cấu trúc chọn trạng thái; giữ component native và React hiện tại. |
| [Radix Themes](https://github.com/radix-ui/themes) | 1faff10, 3.3.0 theo release API, MIT | Tham chiếu khoảng cách, focus và bề mặt; không thêm gói hoặc thay semantics của accordion. |

Đây là đánh giá phù hợp với kiến trúc Next.js và CSS hiện có. Không kiểm thử tích hợp các gói do không nhập component, cài script hoặc thêm phụ thuộc.

## Hình và icon

So sánh [unDraw](https://undraw.co/), [Storyset](https://storyset.com/), [DrawKit](https://www.drawkit.com/) và [Icons8 Ouch](https://icons8.com/illustrations). Dùng hình khối đơn giản như tiêu chí tham khảo, không nhập hoặc phân phối tài sản từ các thư viện. Chọn bộ SVG tự vẽ của dự án để giữ tỷ lệ và màu, thay vì thêm Phosphor hoặc thư viện runtime.

Tài sản public gồm digital-workspace.svg, bảy topic SVG (AI, văn bản, số hóa, dữ liệu, kiểm chứng, an toàn, học tập), roles.svg và data-rules.svg. Tổng 7.468 byte. Tác giả: triển khai gốc cho AI Công Vụ hoặc chỉnh từ SVG gốc WEB-005B của dự án. Không có giấy phép hoặc yêu cầu ghi công bên thứ ba cho các SVG. Icon nét hai tông bắt nguồn từ component Icon cục bộ. Hình WebP cổ điển và sơ đồ hero cũ không còn trong public của bản mới; Git giữ lịch sử. Các concept và ảnh nghiệm thu được bàn giao ngoài website.
