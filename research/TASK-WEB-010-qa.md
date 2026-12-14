# TASK-WEB-010 · Beta kỹ thuật và hồ sơ nghiệm thu tổng thể

> Cập nhật [WEB-009G-FIX01](TASK-WEB-009G-FIX01-qa.md) ngày 14/12/2026. SK04 đang hoàn thiện. Chặn ZIP, TXT và quickstart. Còn 13 tệp. Số 15 trong kết quả trước FIX01 chỉ có giá trị lịch sử. Các ứng viên và FIX03 chưa nghiệm thu.


14/12/2026 · Draft, chờ duyệt. Giữ 7/44 và 5/36. ChatGPT Free, Excel thủ công và đánh giá người học tạm hoãn. Không suy ra nghiệm thu nghiệp vụ từ QA kỹ thuật.

V1.0 Beta chờ duyệt. Giữ nhãn thử nghiệm, giảm tải trước ở điều hướng chính, thêm cấu hình nosniff, Referrer-Policy, Permissions-Policy, hạn chế object, base và nhúng trang, tệp toolkit tải dưới dạng đính kèm. Chưa kiểm header thực trên Vercel.

## Kết quả kỹ thuật ngày 14/12/2026

- Node 22, npm ci dùng lock hiện hữu, cảnh báo ESLint 9.39.5 hết hỗ trợ. lint, typecheck, content:verify-sources 29 nguồn, build 24/24 đầu ra Next. Không đổi package website. npm audit --omit=dev không báo lỗ hổng tại thời điểm chạy. Đây là kiểm tra dependency, không phải kiểm định bảo mật.
- [Bộ QA](../website/scripts/beta-qa.mjs) chạy Chromium tại localhost. 21 trang × 320/360/390/430/768/1440 px × sáng/tối = 252 lượt. Kiểm không tràn ngang, phông nạp cho chuỗi tiếng Việt, reduced motion, nhãn, điều hướng Premium từ slide 1 sang 2 trên tổng 16. Thu 171 URL phân biệt, kiểm tuyến và fragment nội bộ, chỉ kiểm giao thức liên kết ngoài. HTTP 404 đúng trang lỗi, không phát hiện lỗi JS hoặc tải ngoài origin trong lượt này.
- 8 bài, 40 bước, tiến độ, tiếp tục, đặt lại, ôn và lưu trữ bị chặn. Thư viện có 9 thẻ, 6 truy vấn, 4 bộ lọc và 26 đích. Lab kiểm 40 cặp, 7 đầu vào sai, 13 liên kết, 26 lần đọc clipboard, lỗi từ chối và bàn phím. Toolkit tải 15 tệp bằng Enter khớp SHA-256. Năm gói đào tạo và bốn ứng viên đã qua validator ở các bước trước, kiểm lại hash bốn manifest.
- Scan HTML, TXT, JS và MD xuất tĩnh theo dấu hiệu tài liệu nội bộ và kiểm danh mục ZIP. Thử âm trên bản sao tạm cho thấy allowlist từ chối cả tệp lạ và ZIP đổi byte. Không phát hiện dấu hiệu bị cấm theo bộ kiểm tra. Hash Premium giữ nguyên 04fe81b8b8efafa20cbae93c059566ce46b9994b2502047be5dcab3648c752bb.
- JS chung 103 kB theo build, HTML lớn nhất 73.227 byte. SK01 localhost một lần mỗi kích thước, 16 tài nguyên, 565.640 byte truyền tài nguyên, loadEventEnd 110 ms ở 390 px và 84 ms ở 1440 px. Không suy rộng thành hiệu năng mạng thật hoặc Core Web Vitals.

## Phần còn mở

Chưa chạy thiết bị thật, Safari, Firefox, kiểm thử bảo mật chuyên sâu, xác nhận liên kết ngoài, kiểm trực quan mọi slide, dùng Office thực hoặc đo chất lượng AI. Chưa xác minh hết lịch sử sửa đổi pháp lý. Xem [hồ sơ bàn giao](TASK-WEB-010-handover.md) và [ma trận nghiệm thu](TASK-WEB-010-acceptance.md). Không deploy.
