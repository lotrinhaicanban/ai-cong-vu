# Website học tập Vercel — đặc tả nội dung draft
Chưa xây/deploy. Trang chủ: AI Công Vụ — Học để làm, dùng để phát triển. Dành cho cán bộ mới; 8 buổi ×90 phút, 5 Skill, dữ liệu giả lập. Không phải cổng cơ quan nhà nước.
| Route | Nội dung |
|---|---|
| / | giới thiệu, bắt đầu B01, xem Skill, cảnh báo dữ liệu |
| /learn | 8 bài theo thứ tự |
| /learn/[slug] | mục tiêu, kiến thức, thao tác, prompt, bài thực hành, checklist, bài trước/sau |
| /skills | 5 Skill và phạm vi |
| /skills/[slug] | quickstart nguyên văn, cách sao chép, dữ liệu giả lập, kiểm tra đầu ra |
| /lab | hướng dẫn mở ChatGPT Free, chọn Skill, copy prompt và dữ liệu; không gửi tự động |
| /resources | nguồn chính thức đã kiểm tra, trạng thái và ngày; không xuất bản nội dung pending như luật |
| /safety | chỉ giả lập/công khai được phép, dừng khi nghi nhạy cảm, kiểm nguồn, không ký/phát hành |
Nguồn allowlist ứng viên: curriculum/B01–B08/LESSON.md (chỉ phần học viên, loại ghi chú/đáp án), EXERCISE.md (chỉ yêu cầu/gợi ý, loại đáp án), datasets/*.txt chỉ 8 tệp giả lập đã rà; skills/SK01–05/quickstart.md và mẫu nhập đã rà; standards/van-thu chỉ đoạn được chuyên môn duyệt. Không copy cả repo, không public tests, answer-key, results, review, log, ZIP, thông tin tài khoản. Giữ snapshot có source path/blob/version và duyệt từng tệp trước publish. Nội dung draft chỉ preview hạn chế truy cập hoặc dữ liệu đã được phép công khai; production cần người dùng duyệt.
Kỹ thuật đề xuất Next.js App Router TypeScript, static, root website/, npm ci/build; không API/database/auth ứng dụng/analytics/lưu prompt/renderer. Preview Vercel sau lint/typecheck/build, kiểm route/404, mobile, copy nguyên văn, link, allowlist và không lộ đáp án. Không tự merge main hoặc deploy production. Nội dung cụ thể lấy từ LESSON/quickstart, không tự viết lại core. Kế hoạch chưa phải snapshot xuất bản.
