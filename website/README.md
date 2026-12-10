# Website AI Công Vụ V1

MVP đào tạo thử nghiệm cho cán bộ, công chức và nhân viên các phòng ban mới dùng AI. TASK-WEB-001 triển khai website sớm để học B01–B08, tra cứu SK01–SK05 và tạo Prompt SK01 v0.2. Việc dạy thử, kiểm thử AI Skills và duyệt chuyên môn vẫn theo roadmap của dự án.

Website V1 công bố nội dung học viên của SK01. Danh mục SK02–SK05 hiển thị trạng thái phát triển trên website. Xem [roadmap của dự án](../ROADMAP.md) để biết tiến độ soạn và thử từng Skill.

## Chạy tại máy

Cài Node.js 24 LTS và npm. Từ gốc repository chạy:

```sh
cd website
npm ci
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000). Để kiểm tra bản production:

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Cấu trúc

- `src/app/` chứa route Next.js App Router và giao diện dùng Tailwind CSS.
- `src/components/` chứa các thành phần dùng chung, Markdown renderer, nút sao chép và form SK01.
- `scripts/public-sources.mjs` liệt kê nguồn Markdown và dữ liệu giả lập được phép dùng.
- `scripts/content.mjs` đồng bộ và kiểm tra snapshot cùng các đường dẫn nội bộ.
- `content/snapshot.json` lưu nội dung học viên, phiên bản bài học và Skill, đường dẫn và SHA-256 của từng nguồn.
- `public/materials/` chứa tám tệp văn bản giả lập cho phần tải dữ liệu.

Next.js và React phụ trách giao diện và tạo trang tĩnh. React Markdown tắt HTML thô và lọc URL, remark-gfm hỗ trợ bảng và checklist, Lucide cung cấp biểu tượng. TypeScript strict, ESLint, Tailwind CSS và PostCSS phục vụ quá trình phát triển và build.

## Cập nhật nội dung

Sửa Markdown nguồn trong `curriculum/` hoặc `skills/` tại gốc repository. Cập nhật danh sách cho phép chỉ khi có thay đổi về tệp được phép xuất bản. Từ `website/` chạy:

```sh
npm run content:sync
npm run content:check
npm run build
```

Kiểm tra diff của `content/snapshot.json` và `public/materials/` trước khi commit cùng thay đổi nguồn. Script loại bỏ mục ghi chú giảng viên và mục đáp án trong tài liệu học viên. Danh sách cho phép chỉ bao gồm bài học, bài tập, dữ liệu giả lập và một số tài liệu SK01 dành cho học viên. Đáp án riêng, nghiên cứu nội bộ, tài liệu pilot và ca kiểm thử SK01 nằm ngoài snapshot. Ví dụ minh họa có sẵn trong giáo trình được giữ để người học đối chiếu.

`content:check` chạy được từ riêng thư mục `website/`. Lệnh kiểm tra nguồn khai báo, slug, liên kết nội bộ đã chuyển đổi và toàn bộ tệp công khai. Biểu mẫu lab xử lý trong bộ nhớ trình duyệt. Người dùng tự sao chép và tự dán Prompt vào nền tảng AI được phép.

## Triển khai Vercel

Sau khi được xác nhận triển khai, truy cập dashboard Vercel, chọn **Add New → Project** và import repository GitHub `lotrinhaicanban/ai-cong-vu`. Dùng quyền truy cập GitHub hiện có đối với repository riêng.

| Thiết lập | Giá trị |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | `website` |
| Node.js Version | 24.x |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | Mặc định của Next.js |
| Environment Variables | Để trống |

Để tạo bản Preview, dùng nhánh tính năng qua Git integration sau khi cấu hình dự án. Kiểm tra log cài đặt và build, mở trang chủ, một bài học, SK01 và lab trên URL Preview. Kiểm tra quyền truy cập của Preview theo cấu hình tài khoản trước khi chia sẻ URL. Triển khai production khi người phụ trách xác nhận.

Nguồn thiết lập: [Vercel — Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) và [Next.js — Installation](https://nextjs.org/docs/app/getting-started/installation).

## Phạm vi kiểm thử

Kiểm thử website bao gồm nội dung, hành vi giao diện, tạo và sao chép Prompt tại trình duyệt. Kiểm thử đầu ra AI, thẩm định pháp lý, dạy thử và duyệt chuyên môn là các công việc riêng được theo dõi trong roadmap.
