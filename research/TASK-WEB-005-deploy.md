# TASK-WEB-005-DEPLOY — Beta công khai

Ngày 10/12/2026. Chủ dự án phê duyệt cập nhật trực tiếp Beta công khai. [URL production](https://ai-cong-vu-website.vercel.app/). Phạm vi WEB-005 gồm tổng quan 8 bài và mẫu microlearning B01; kế hoạch học thử B01 và đánh giá Skill là các mốc riêng.

## GitHub và Vercel

- Production trước cập nhật: ceff48071959dcd86bfdc06b3c3249c7aba2009b. PR #5 đã hợp nhất vào WEB-004 tại 80e5b3e6f8a11448dee3879fef551be0f4aa6afe.
- [PR #4](https://github.com/lotrinhaicanban/ai-cong-vu/pull/4) đã hợp nhất vào production tại dc7852ca90e748db33bf645d6dcace8d6d2176e6. PR #5 giữ lịch sử đã hợp nhất.
- Cấu hình website/vercel.json bật Git auto-deploy cho production; các nhánh dạy thử và rà soát tiếp tục tắt. Dùng preset Next.js, npm ci, npm run build và static export hiện có. Bước đối chiếu URL đang phục vụ và bằng chứng smoke test công khai được cập nhật tại [PR #4](https://github.com/lotrinhaicanban/ai-cong-vu/pull/4).

## Khắc phục phân loại deployment

Commit a53ab4d2126de41684cf4c1072482f69820a2958 đã kích hoạt Git build nhưng Vercel xếp vào Preview do môi trường Production theo dõi nhánh main. Tên miền chính thời điểm đó chưa phục vụ WEB-005. Đã đổi Branch Tracking của môi trường Production sang production và nhận thông báo lưu thành công. Commit ghi nhận thay đổi này kích hoạt một Git build mới từ production với cấu hình môi trường đã sửa.

## QA trước cập nhật

- Node 22.24.0 chạy npm ci, lint, typecheck, content:verify-sources và Next.js static build. Đối chiếu 29 nguồn, 8 bài học, 8 bài tập, 8 dữ liệu giả lập và 5 quickstart. Bản xuất không chứa các dấu hiệu đáp án, phiếu chấm, ghi chú giảng viên, sổ kết quả hoặc fixture được quét.
- Cây WEB-004 sau merge PR #5 khớp cây bản WEB-005 đã QA. So diff với production trước cập nhật: chỉ website và tài liệu định hướng; core Skill, snapshot và lịch sử TASK-006 giữ nguyên.
- [QA WEB-005](TASK-WEB-005-qa.md) ghi các ca 114 lượt hiển thị và 23 lần sao chép trên bản build cục bộ. Kiểm chứng trực tiếp production là bước riêng.
