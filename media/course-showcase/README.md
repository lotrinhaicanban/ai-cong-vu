# TASK-MEDIA-001 — Course Showcase Premium V1.0

Ghi chú ban đầu 2026-12-13: Chủ dự án duyệt lưu bản Premium 16 slide, 10–15 phút, HTML/PPTX/PDF và speaker notes; phát hành tại https://ai-cong-vu-website.vercel.app/gioi-thieu.

Trạng thái: tài liệu đã tạo ngoài repo; cần nhập nguyên bản bốn tệp AI-Cong-Vu-Premium.html, AI-Cong-Vu-Premium.pptx, AI-Cong-Vu-Premium.pdf, AI-Cong-Vu-Premium-Notes.md. Chưa xác nhận deploy.

Tách media khỏi giáo trình và Skill. Chỉ công khai HTML đã rà soát; lưu PPTX/PDF/notes ngoài public. Tạo route /gioi-thieu với trình chiếu nguyên bản, kiểm bàn phím, fullscreen, mobile, font tiếng Việt và reduced motion. Cập nhật allowlist public có hash, không bỏ kiểm tra nội dung. Không thay đổi main, core Skill, snapshot hay WEB-006. Phối hợp Codex, tích hợp từ production mới nhất sau khi kiểm xung đột; chạy lint/typecheck/content verification/build, kiểm route và Vercel production trước khi báo hoàn tất.

Bản Premium dùng Noto Sans, minh họa vector 2D; chưa nghiệm thu animation trên thiết bị thật. Khóa học Beta, Skill chưa nghiệm thu chuyên môn.

## Bàn giao TASK-MEDIA-001-DEPLOY · 13/12/2026

Đã nhập bốn tệp gốc từ AI-Cong-Vu-Premium-Archive.zip (SHA-256 bc36febddbfca71b096bd144cf5f502a2309a6e2517859fedc47234a2fea768d). Các mã dưới đây khớp manifest trong ZIP.

| Tệp | SHA-256 |
| --- | --- |
| AI-Cong-Vu-Premium.html | 04fe81b8b8efafa20cbae93c059566ce46b9994b2502047be5dcab3648c752bb |
| AI-Cong-Vu-Premium.pptx | 5a122f60d57d494032011b1faabd46ee2dd1a0936932fd0082ab458e83a408e2 |
| AI-Cong-Vu-Premium.pdf | d10f98abe398321e948a6b354cd8f187d5d977a2e57fdb74c9a6f675e064174e |
| AI-Cong-Vu-Premium-Notes.md | 11b5592a6af1e3c4120c11ae3928b040d7a8f593a6db179e5039c67e2ba12ff9 |

Trang chủ dẫn tới [/gioi-thieu/](https://ai-cong-vu-website.vercel.app/gioi-thieu/). Chỉ HTML có bản sao trong website/public. Kiểm hash trước build và đối chiếu trực tiếp với bản lưu khi chạy content:verify-sources. Dùng phím mũi tên, Home/End và nút toàn màn hình. Nên xoay ngang điện thoại để đọc slide 16:9. Noto Sans phụ thuộc máy, bản gốc cho phép Arial/sans-serif dự phòng.

WEB-006 giữ riêng tại PR #9. Xác minh triển khai thực tế theo trạng thái GitHub và báo cáo phát hành sau hợp nhất.

### QA trước phát hành

Node 22, npm ci, lint, typecheck, content:verify-sources (29 nguồn) và Next.js static build thành công. Tệp ngoài danh sách hoặc HTML sai hash đều bị từ chối trong hai thử nghiệm trên bản sao. Không có PPTX, PDF hay ghi chú trong out.

Đã sửa tiêu điểm khi iframe tải trước React. Chromium, Firefox và WebKit mở từ trang chủ và kiểm 16 slide ở 320×640, 390×844, 844×390, 768×1024, 1440×900. Đã thử Trước/Tiếp, phím mũi tên, Space, Page Up/Down, Home/End, animation và reduced motion. Chromium kiểm bật/tắt toàn màn hình, 404 cho ba tệp lưu trữ và nhận diện Arial dự phòng trên mẫu chữ tiếng Việt. Chưa kiểm trên điện thoại vật lý. Không thay đổi slide, core Skill, lịch sử hoặc snapshot.

### Điều chỉnh đường dẫn trên Vercel

Bản triển khai đầu trả 200 cho trang ngoài nhưng 404 cho /course-showcase.html. Vercel phục vụ đúng hash tại /course-showcase/. Để thống nhất với máy chủ tĩnh, trang đọc HTML đã kiểm hash lúc build và truyền nguyên văn qua srcDoc. Khi xác minh cần kiểm hash srcDoc và tương tác thực tế trong khung.
