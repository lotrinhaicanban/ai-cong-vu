# TASK-WEB-005C — Nghiên cứu thiết kế

## Công cụ thiết kế

Đọc tài liệu tại các commit dưới đây. Áp dụng tiêu chí bằng tay trên mã và ảnh render trong workspace. Không chạy script/cài đặt upstream, không sao chép mã và không cấp quyền truy cập repo.

| Kho | Bản đọc và giấy phép | Tương thích và cách sử dụng |
| --- | --- | --- |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) | c82f95b, LICENSE.txt của skill là Apache-2.0 | SKILL.md dạng chỉ dẫn có thể đọc trong Codex. Áp dụng hero theo ngữ cảnh công việc, một điểm nhấn, phân cấp chữ và giảm lặp card. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/95b29e8302d486bb41278b3e0d3602637d7e059a) | 95b29e8, MIT | README có Codex CLI, trình cài npm và công cụ tìm kiếm Python 3. Dùng các tiêu chí tĩnh về chạm, phản hồi và trạng thái. Chưa chạy công cụ tìm kiếm hoặc trình cài. |
| [Impeccable](https://github.com/pbakaus/impeccable/tree/bc91dceb9443dfa14e8c2f4b1e50cfeb30a8d382) | bc91dce, package 4.13.8, engine 0.1.42, Apache-2.0 | Có bản .agents; package chứa công cụ build và mô-đun tùy chọn. Có runner phát hiện và tích hợp trình duyệt. Chỉ dùng rubric critique bằng tay cho người học mới trên mobile và người quay lại. |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0) | 952435f, 2.5.1, MIT | Có shell installer, hooks, script Node và tài sản demo. Đã đọc để so sánh; không đưa vào quy trình chạy. |
| [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines) | 5a37a63, 1.1.0; README repo ghi MIT | Skill review dạng văn bản, dùng tài liệu kèm theo với SHA-256 khớp metadata. Rà ảnh có alt/kích thước, focus, sticky nav và reduced motion bằng mã và Chromium. |

Kiểm tra tương thích giới hạn ở cách đọc hướng dẫn trong Codex và các đường cài được khai báo. Các phụ thuộc bắc cầu và hành vi runtime của installer/runner chưa được xác nhận. Các công cụ này nằm ngoài bộ Skill học viên.

## Nguồn tham khảo

- [Brilliant](https://brilliant.org/) và [Duolingo](https://www.duolingo.com/) gợi ý học qua một hành động và phản hồi ngắn. [Sana](https://sana.ai/) được xem qua trang công khai hiện hành. Đối chiếu phân cấp ở [Mobbin](https://mobbin.com/explore/sites/categories/learning-website-design) (giới hạn đăng nhập), [Awwwards](https://www.awwwards.com/) và [Behance](https://www.behance.net/). [Land-book](https://land-book.com/) không tải được qua công cụ duyệt.
- Xem thư viện [unDraw](https://undraw.co/) và [ManyPixels](https://www.manypixels.co/gallery) để cân nhắc vector có hệ thống. [Storyset](https://storyset.com/) và [Blush](https://blush.design/) không tải được qua công cụ duyệt. Chọn ảnh biên tập gốc cho hero và giữ sơ đồ tự tạo cho bài học.
- So sánh [Phosphor](https://phosphoricons.com/), [Lucide](https://lucide.dev/), [Tabler](https://tabler.io/icons) và [Iconoir](https://iconoir.com/) theo nét, sự nhất quán và khả năng sửa trong dự án. Giữ bộ icon cục bộ hiện có. Không nhập tài sản bên ngoài, vì vậy không có giấy phép tài nguyên tham khảo nào được áp dụng vào bản phát hành.

## Tài sản đưa vào build

- studio-editorial.webp, 99.958 byte, 960 × 640. Minh họa gốc tạo cho nhiệm vụ bằng công cụ ImageGen tích hợp. Nhân vật hư cấu, giấy trắng, không logo hoặc dữ liệu thật. Nguồn: tạo cho dự án, không lấy từ bộ ảnh bên ngoài. Không có nghĩa vụ ghi công nguồn ảnh bên ngoài. Prompt: minh họa biên tập gouache và graphite về hai đồng nghiệp Việt Nam hư cấu đối chiếu bản nháp bên máy tính, giấy kem và xanh rừng, không chữ, dấu hoặc logo.
- data-rules.svg, roles.svg, workflow.svg và component Icon: tài sản có sẵn trong AI Công Vụ từ WEB-005B và các nhánh trước; tác giả dự án, hồ sơ nguồn giữ trong Git. Không thêm gói icon hoặc quyền phân phối mới. Các font hệ thống được gọi bằng CSS, không phân phối tệp font.
- Hai concept là render HTML nội bộ do dự án tạo. Chúng nằm trong gói bằng chứng bàn giao và nằm ngoài thư mục công khai.
