# AI Công Vụ — bản dạy thử

Website đào tạo tĩnh dùng Next.js App Router, TypeScript và CSS responsive. Có 8 bài học, 8 bài tập, 8 bộ dữ liệu giả lập, 5 quickstart nguyên văn, phòng thực hành, thư viện nguồn văn thư và hướng dẫn an toàn. Người học tự sao chép dữ liệu và thao tác trên ChatGPT.

## Kiểm tra tại máy

Dùng Node.js 22.x và npm. Từ thư mục `website/` chạy:

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npm run dev
```

`npm run dev` mở website tại `http://localhost:3000`. Bản xuất tĩnh nằm trong `out/`. Trình phục vụ tĩnh cần trả mã 404 cùng trang `404.html` cho route thiếu.

Next.js và cấu hình ESLint dùng cùng bản 15.5.29. Bản này kéo PostCSS 8.4.31, bị cảnh báo trong npm audit. Override giới hạn ở PostCSS dưới Next.js, dùng 8.5.34. Cần kiểm tra lại override khi cập nhật Next.js.

## Giao diện học tập

Tiến độ chỉ lưu danh sách mã B01–B08 đã hoàn thành trong trình duyệt. Checklist tự đánh giá và lab dùng trong phiên hiện tại. Giao diện mặc định theo hệ thống và có nút đổi sáng/tối trong phiên.

## Nguồn và snapshot

`content/allowlist.json` chứa 29 nguồn đã đối chiếu kỹ thuật, gồm đường dẫn và Git blob. Snapshot kèm phiên bản bài học, bài tập và quickstart. Nội dung bài học dùng phần học viên. Bài tập chỉ lấy **Yêu cầu** và **Gợi ý**. Ví dụ minh họa trong bài học được giữ để hướng dẫn thao tác. Phiếu trả lời, ghi chú giảng viên, bảng chấm, tài liệu nội bộ và sổ kết quả nằm ngoài dữ liệu xuất.

Khi có thay đổi nguồn, rà soát văn bản và Git diff trước khi cập nhật các Git blob tương ứng trong allowlist. Với checkout đầy đủ, chạy từ `website/`:

```sh
npm run content:sync
npm run content:verify-sources
```

`content:verify-sources` tái tạo nội dung từ đúng blob để so từng snapshot. `content:check` được gọi trước mỗi build và chạy độc lập bằng dữ liệu đã commit. Duyệt kỹ thuật xác nhận xuất đúng nội dung đã giới hạn. Người phụ trách vẫn cần duyệt nội dung để dùng trong lớp.

## Vercel Preview có kiểm soát truy cập

- Xác nhận dự án Vercel hiện có, quyền deploy Preview, quyền của nhóm xem và mốc duyệt nội dung trước khi triển khai.
- Đặt Root Directory `website`, Node.js 22.x và kiểm tra cấu hình trong `vercel.json`. Preset Next.js, Install Command `npm ci`, Build Command `npm run build`, giữ Output Directory mặc định của Next.js. Không yêu cầu biến môi trường của ứng dụng.
- Trong dự án, bật **Vercel Authentication** với phạm vi bao phủ Preview, chẳng hạn **Standard Protection**. Kiểm tra Preview domain không nằm trong danh sách ngoại lệ. Sau đó triển khai thủ công dưới môi trường Preview từ commit đã kiểm thử của nhánh `feat/web-001-teaching`.
- Mở URL Preview trong phiên ẩn danh để xác nhận người lạ bị yêu cầu xác thực. Dùng tài khoản có quyền để thử B01, SK01, lab và 404 trước khi chia sẻ URL cho nhóm.
- `vercel.json` tắt Git auto-deploy cho nhánh dạy thử, production và nhánh rà soát UI để việc đẩy commit chờ xác nhận bảo vệ Preview. Giữ dự án và nhánh production hiện tại. Hướng dẫn chính thức [Deployment Protection](https://vercel.com/docs/deployment-protection) và [Git Configuration](https://vercel.com/docs/project-configuration/git-configuration).

Chưa xác nhận được dự án Vercel đã liên kết, quyền deploy, thiết lập bảo vệ Preview hoặc duyệt nội dung. Chưa có URL Preview.

## Lộ trình sau Beta

[WEB-004–WEB-010](../ROADMAP.md#lộ-trình-website-đã-duyệt) ưu tiên trải nghiệm toàn khóa trước kiểm thử Skill chuyên sâu. Xem [báo cáo rà soát WEB-004](../research/TASK-WEB-004-review.md) và [đặc tả trải nghiệm WEB-005](../research/TASK-WEB-005-learning-experience.md).
