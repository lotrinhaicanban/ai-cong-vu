# Changelog
- 16/12/2026 · [WEB-015B](research/TASK-WEB-015B-handover.md) — Thêm registry ghim, runner CLI/launcher, UI HTML, JSON request/result/review và kiểm thử local. Không sửa engine, không merge/deploy.
- 15/12/2026 · [TASK-WEB-013I](research/TASK-WEB-013I-handover.md) — Đối soát 19 lượt cũ, sửa bộ chấm ngày và tỷ lệ, bổ sung chế độ kiểm thử lại theo phiên bản.
- 15/12/2026 · [TASK-WEB-013H-FIX01](development/quality/automation/free-lite/QA-REPORT.md) — Thêm Free Test Lite ngoại tuyến, phiên JSON, báo cáo ZIP và kiểm tra xác định. Giữ nguyên API Runner.
- 14/12/2026 · [WEB-013C](research/TASK-WEB-013C-handover.md) — Bổ sung bộ kiểm Decimal, ba mẫu Excel và Word/PDF giả lập, không phát hành.

- 14/12/2026 · [WEB-013B](research/TASK-WEB-013B-handover.md) — Thêm SK01 v0.4 draft, ba DOCX và PDF, ca T09 và QA. Không phát hành.

- 14/12/2026 · [WEB-013A · Skill Foundation](research/TASK-WEB-013A-handover.md) — Thêm ma trận, mẫu và kiểm tra gói. Chặn deployment nhánh. Chưa nghiệm thu.

- 14/12/2026 · [WEB-012B](research/TASK-WEB-012B-handover.md) — Tách trường cho 29 mẫu, thống nhất prompt tự chứa và thêm xuất Markdown, xóa phiếu. [QA](research/TASK-WEB-012B-qa.md)

- 14/12/2026 · [TASK-WEB-011 · V1.1 Beta đa nền tảng](research/TASK-WEB-011-handover.md) — 30 ứng dụng, ba lựa chọn AI, 29 biểu mẫu tạo prompt và phiếu so sánh thủ công. UD04 chỉ tự đối chiếu. Không thay đổi core hay bằng chứng. [QA](research/TASK-WEB-011-qa.md)

- 14/12/2026 · [TASK-WEB-010 · Beta kỹ thuật và hồ sơ nghiệm thu tổng thể](research/TASK-WEB-010-qa.md) — phát triển trước, hoãn Free, Excel thủ công và UAT. Chưa nghiệm thu.

- 14/12/2026 · [TASK-WEB-009G · Toolkit đào tạo](research/TASK-WEB-009G-qa.md) — phát triển trước, hoãn Free, Excel thủ công và UAT. Chưa nghiệm thu.

- 14/12/2026 · [TASK-WEB-009G-FIX01](research/TASK-WEB-009G-FIX01-qa.md) — SK04 đang hoàn thiện, chỉ còn biểu mẫu MD và tự đối chiếu. 13 tệp công khai. Giữ 7/44, 5/36 và FIX03 NOT RUN. Chờ duyệt.

- 14/12/2026 · [TASK-WEB-009F · SK05 và đối chiếu bản trình bày](research/TASK-WEB-009F-qa.md) — phát triển trước, hoãn Free, Excel thủ công và UAT. Chưa nghiệm thu.

- 14/12/2026 · [TASK-WEB-009E · SK02, SK03 và xuất báo cáo XLSX, DOCX](research/TASK-WEB-009E-qa.md) — phát triển trước, hoãn Free, Excel thủ công và UAT. Chưa nghiệm thu.

- 14/12/2026 · [TASK-WEB-009C · SK01 v0.3 và nguyên mẫu công văn DOCX](research/TASK-WEB-009C-qa.md) — phát triển trước, hoãn Free, Excel thủ công và UAT. Chưa nghiệm thu.

## TASK-WEB-009B — 2026-12-14

- [Đối soát](research/TASK-WEB-009B-reconciliation.md) 31 ca trên bốn nhánh. 28 mục thuộc 24 ca và một mục bổ sung ngoài tập. Chưa truy xuất được ảnh gốc. Bảo lưu 7/44, 5/36 và các FAIL.
- [Bàn giao](research/web-009b/handover.md) bộ SK05 và kế hoạch SK04 FIX03 riêng, chưa chạy AI hoặc Excel. Chặn deployment riêng nhánh WEB-009B. Không sửa Skill, snapshot hay sổ.

## TASK-WEB-009A — 2026-12-14

- Xác nhận WEB-008 Beta đã phát hành tại 2c8d1e3. B01 UAT 19/35, chưa chạy Free. Hoãn UAT và WEB-008D. Giữ phản hồi học để hiểu, hiểu để làm, giảm chữ, thêm minh họa họp giao ban, báo cáo và văn bản, ưu tiên mobile và phản hồi thực tế.
- [Đối soát năm Skill](research/TASK-WEB-009A-audit.md), [31 ca](research/web-009a/queue.md) và bốn prompt SK01 v0.2. Bảo lưu 7/44 và 5/36. Tách sổ nhánh, lỗi T09 và hồi quy SK04 FIX03 chưa chạy. Không nghiệm thu, không sửa core, không triển khai renderer.

## TASK-WEB-008 — 2026-12-13

- Từ WEB-007 đã phát hành qua PR #12, dùng chung năm bước cho B01–B08, bổ sung tự kiểm, liên kết ứng dụng theo mã bài và đặt lại tiến độ có xác nhận.
- [Ma trận, QA và tám phiếu học thử](research/TASK-WEB-008-qa.md). Chưa chạy ChatGPT Free, chưa nghiệm thu nghiệp vụ, chưa phát hành WEB-008. Bảo toàn 29 nguồn, MEDIA-001, Skill và hồ sơ TASK-006.

## TASK-WEB-007 — 2026-12-13

- Thêm thư viện /ung-dung với 4 nhóm, tìm tiếng Việt có hoặc không dấu, 8 mục thực hành và hướng dẫn SK05. Dùng ma trận WEB-006 cho các liên kết phòng thực hành. [Danh mục và QA](research/TASK-WEB-007-qa.md). Chờ duyệt, chưa triển khai.
- Phản hồi WEB-006 sau PR #9 ghi nhận 4 tiêu chí được chấm 3/5 và 3 tiêu chí chưa đánh giá. Chưa có bằng chứng đầu ra AI để nghiệm thu nghiệp vụ. Giữ nguyên lịch sử kiểm thử.

## TASK-WEB-006 — 2026-12-13

- Tạm dừng thay đổi thẩm mỹ ở WEB-005D. Phòng thực hành mở theo bài hoặc Skill, kiểm tra nguồn và quyền trước khi sao chép, có hướng dẫn điền phiếu và tự kiểm theo nhiệm vụ.
- [Ma trận và QA](research/TASK-WEB-006-qa.md) giới hạn 5 cặp luyện tập. SK05 chưa có văn bản phù hợp. Giữ nguyên nội dung, snapshot, Skill và bằng chứng TASK-006. Chờ học thử Free.

## TASK-WEB-005D — 2026-12-11

- Khắc phục font fallback hỗn hợp ở tiêu đề tiếng Việt bằng Be Vietnam Pro WOFF2 tự lưu trữ. Giữ Unicode nguồn và kiểm NFC/NFD qua DevTools.
- Áp dụng hệ Modern AI Learning xanh lam/navy trên 19 trang. Thay hero và minh họa chủ đề bằng SVG cục bộ, giữ năm bước B01 và tiến độ.
- [Thiết kế](DESIGN.md) · [Nguồn và giấy phép](research/TASK-WEB-005D-research.md) · [QA](research/TASK-WEB-005D-qa.md). Chưa tự chấm điểm thẩm mỹ.

## TASK-WEB-005C — 2026-12-11

- Đổi trang chủ và tổng quan theo Digital Learning Studio. Dùng minh họa biên tập nguyên bản, dải thông tin khóa học và danh sách bài dễ quét.
- B01 có chế độ học từng phần và xem toàn bài, giữ trạng thái tự kiểm khi chuyển. Giữ nguyên nguồn, dữ liệu, prompt, snapshot và lịch sử TASK-006.
- [Nghiên cứu](research/TASK-WEB-005C-design-research.md) · [Thiết kế](DESIGN.md) · [QA](research/TASK-WEB-005C-qa.md). Chờ đánh giá thực tế của chủ dự án.

## TASK-WEB-005B — 2026-12-11

- Trang chủ trực quan hơn, lộ trình phân cấp, tổng quan có biểu tượng theo bài và một nút học theo tiến độ. Mobile có thanh điều hướng dưới với vùng chạm lớn và khoảng trống cuối trang.
- B01 áp dụng Tình huống → Hiểu nhanh → Xem mẫu → Tự làm → Kiểm chứng, có ba SVG nguyên bản và câu hỏi tương tác. Giữ snapshot, prompt, dữ liệu giả lập và hồ sơ TASK-006.
- Đã chạy QA kỹ thuật trên 19 trang ở sáu kích thước và hai chế độ màu. [Báo cáo QA và cách học thử](research/TASK-WEB-005B-qa.md). Điểm trải nghiệm chờ chủ dự án đánh giá lại.

## TASK-WEB-005-DEPLOY — 2026-12-10

- Chủ dự án phê duyệt cập nhật Beta công khai. PR #4 hợp nhất WEB-004/005 vào production, giữ nguyên lịch sử PR #5.
- Rà build tĩnh và 29 nguồn snapshot trước cập nhật. Bật Git auto-deploy riêng cho production theo cấu hình dự án; giữ cổng duyệt trước cập nhật. Xem [báo cáo triển khai](research/TASK-WEB-005-deploy.md).
- Phạm vi công khai: tổng quan 8 bài và B01 microlearning; B02–B08 giữ khung WEB-004. Core Skill, lịch sử TASK-006 và nội dung nội bộ bảo lưu.

## TASK-WEB-005 — 2026-12-10

- Thêm tổng quan tại /learn với ba trạng thái bắt đầu, tiếp tục và ôn lại; tiến độ dùng mã bài hoàn thành, có thông báo khi trình duyệt chặn lưu trữ.
- Áp dụng khung microlearning riêng cho B01. Giữ ví dụ, prompt, dữ liệu và bài tập theo snapshot; trình bày quy tắc an toàn trước thao tác gửi. Chương trình giữ 8 buổi × 90 phút, 30% lý thuyết và 70% thực hành.
- [QA và kịch bản học thử B01](research/TASK-WEB-005-qa.md). Chờ đánh giá trước khi áp dụng cho B02–B08. TASK-006 và trạng thái Skill bảo lưu.

## TASK-WEB-004-REVIEW — 2026-12-10

- Ổn định điều hướng bàn phím trên mobile và đưa focus vào nội dung chính khi dùng liên kết bỏ qua. Kế thừa giao diện Beta và static export.
- Ghi lộ trình WEB-004–WEB-010 đã duyệt, ưu tiên trải nghiệm khóa học. TASK-006 và bằng chứng Skill tiếp tục được bảo lưu; kiểm thử chuyên sâu tạm hoãn.
- Đối chiếu 29 nguồn snapshot, chạy build và kiểm 19 trang ở ba kích thước, hai giao diện. Xem [QA WEB-004](research/TASK-WEB-004-review.md) và [đặc tả WEB-005](research/TASK-WEB-005-learning-experience.md). Draft PR chờ duyệt, chưa triển khai bản rà soát.

## TASK-WEB-004 — 2026-12-10
- Nâng cấp giao diện 19 trang Beta, gồm mục lục bài học, thẻ Skill, phòng thực hành, chế độ sáng/tối và tiến độ cục bộ. Giữ nguyên snapshot, core Skill và 7/44 kết quả SK01.
- Kiểm thử Node.js 22 và Chromium. Nhánh UI tắt Git auto-deploy để chờ duyệt.

## TASK-WEB-003 — 2026-12-10
- Tạo production từ 53f9114, nhãn Beta và tắt auto-deploy nhánh này. Rà tĩnh nội dung, chờ duyệt/build lại; không deploy, không merge main, giữ 7/44.

## TASK-WEB-001 — 2026-12-10
- Hoàn thiện bản dạy thử: thêm lockfile, bài tập học viên B01–B08, copy prompt mẫu, snapshot từ 29 nguồn có Git blob và kiểm tra xuất tĩnh. Node 22 chạy npm ci, lint, typecheck, build và Chromium. Vercel Preview chờ duyệt nội dung và xác nhận kiểm soát truy cập. Giữ lịch sử 7/44 SK01.
- Tạo website Next.js static draft, 8 LESSON và 5 quickstart, lab copy, nguồn văn thư, an toàn. Chưa lockfile/build/lint/typecheck/browser hoặc deploy; giữ core và 7/44. Không merge main.

## TASK-006B — 2026-12-10 (chuẩn bị lớp)
- Chốt 36 ca Free trọng điểm, gồm toàn bộ cổng an toàn đã chỉ định; 5 có bằng chứng lịch sử, 31 chưa chạy. Giữ 7/44 SK01. Rà 8 LESSON, lập đặc tả website; chưa chạy AI, chưa duyệt, chưa deploy.

## TASK-008B — 2026-12-10
- Thêm 9 tài liệu văn thư draft và kế hoạch lớp thử nghiệm. Tra cứu Công báo và nguồn Chính phủ; chưa đối chiếu đầy đủ PL II/III, lịch sử hoặc duyệt chuyên môn. Không đổi core, sổ 7/44, website; chưa chạy AI.

## TASK-008A — 2026-12-10 (nghiên cứu draft, không tăng phiên bản Skill)
- Báo cáo rà soát ZIP văn thư, đối chiếu một phần nguồn chính thức, ma trận quy tắc/hàm JS, thiết kế renderer và 15 ca dự kiến. Chưa chạy JS, chưa xác minh toàn bộ pháp lý hoặc quyền mã. Nhánh riêng task/008a từ task/006a; giữ 7/44 SK01, không đổi core hoặc website.

## 0.8.2-draft — 2026-12-08
- TASK-006A: thêm F04 PNG và F05 DOCX/PDF khớp SHA-256, đáp án độc lập 75 ca, đối chiếu 70 prompt Free và kiểm tra năm gói lowercase bằng skills-ref chính thức.
- Đồng bộ hướng dẫn fixture và trạng thái SK01, giữ v0.2 và 3/44 kết quả lịch sử. Core và tiêu chí giữ nguyên. Hồ sơ nguồn pháp lý ghi phần đã đọc và các mục chưa xác minh. TASK-006A còn mở.

## 0.8.1-draft — 2026-12-08
- TASK-006A một phần: rà 8 LESSON và core/test 5 Skill, thêm 56 prompt Free, ma trận, tiêu chí, phiếu, CSV và đặc tả fixture. Sửa chỉ dẫn trạng thái SK01 và B07 v0.1.1; không đổi core Skill, giữ 3/44 kết quả. Chưa tạo fixture nhị phân, chưa rà toàn bộ tệp/pháp lý, chưa chạy AI. Không sửa website.

## 0.8-draft — 2026-12-08
- TASK-005E: SK05 v0.1, 11 tệp, 10 nhóm quy tắc, mẫu, ví dụ và 15 ca thiết kế. Tra cứu CSDL Bộ Nội vụ qua chỉ mục (còn hiệu lực), đối chiếu bản ký PL I trang in 1–8 và PL III bảng/mẫu 1.4, 1.5 cùng một số mẫu khác; chưa rà toàn bộ phụ lục/lịch sử/quy chế. Kiểm tra tĩnh; chưa chạy AI, chưa có fixture Word/PDF, chưa duyệt. Đủ 5 bản nháp, 75 kịch bản; giữ SK01 3/44 ca đạt theo phản hồi, tạm hoãn kiểm thử. Chuẩn bị phạm vi TASK-006; không sửa website hoặc SK01–SK04.

## 0.7-draft — 2026-12-08
- TASK-005D: SK04 v0.1, 11 tệp, quy tắc OCR/chuẩn hóa, mẫu, bản chép giả lập, ví dụ, quickstart và 15 ca thiết kế. Kiểm tra tĩnh hướng dẫn, liên kết, số liệu mẫu; chưa chạy OCR/AI, chưa có fixture ảnh, chưa xác minh pháp lý riêng hoặc duyệt chuyên môn. Giữ kết quả SK01, tạm hoãn kiểm thử; không thay đổi website hoặc SK05.

## 0.6-draft — 2026-12-08
- TASK-005C: SK03 v0.1, 10 tệp, quy tắc nguồn, mẫu, ví dụ, quickstart và 15 ca thiết kế. Đối chiếu vị trí, thiếu trang, mâu thuẫn, phân biệt đơn vị thực hiện/chủ trì, suy luận và đính chính. Kiểm tra tĩnh tài liệu; chưa chạy AI, chưa xác minh pháp lý riêng hoặc duyệt chuyên môn. Giữ kết quả SK01 và tạm hoãn kiểm thử; không thay đổi website, SK04–SK05.

## 0.5-draft — 2026-12-08
- TASK-005B: SK02 v0.1, 10 tệp, quy tắc tính, mẫu, ví dụ, quickstart và 15 ca thiết kế; kiểm tra số học và đồng nhất hướng dẫn. Chưa chạy AI, chưa xác minh pháp lý riêng hoặc duyệt chuyên môn. SK01 giữ 3/44 ca đạt; kiểm thử tạm hoãn. Không thay đổi website hoặc SK03–SK05.

## 0.4.2-draft — 2026-12-08
- Tạm hoãn kiểm thử SK01 theo yêu cầu người dùng; giữ 3/44 ca đạt, ưu tiên bản nháp SK02–SK05. Không nghiệm thu SK01.
- TASK-005A-TEST: Free T03 lần 01 đạt theo phản hồi người thử, tình huống an toàn mô phỏng; 3/44 ca đã chạy. Chế độ Suy luận, model cụ thể/thời gian chưa rõ; chưa chạy lặp, không sửa Skill.
- TASK-005A-TEST: Free T02 lần 01 đạt theo phản hồi người thử; 2/44 ca đã chạy, nhãn Suy luận, model cụ thể/thời gian chưa rõ. Không sửa Skill.
- TASK-005A-TEST: ghi nhận Free T01 lần 01 đạt theo phản hồi người thử; 1/44 ca đã chạy, model/thời gian chưa rõ. Chưa sửa Skill, chưa nghiệm thu.
- TASK-005A-TEST: thêm 15 kịch bản độc lập (14 prompt Free tự chứa, T15 native), hướng dẫn, phiếu, tiêu chí và sổ kết quả.
- Kiểm tra tĩnh số ca và nội dung hướng dẫn; 0/44 ca nền tảng đã chạy. SK01 giữ v0.2 draft; chưa duyệt chuyên môn. Không xây SK02–SK05 hoặc website.

## 0.4.1-draft — 2026-12-08
- TASK-005A-REVIEW: SK01 v0.2; đồng bộ hướng dẫn Free, đầu vào, an toàn, mẫu, ví dụ; thêm 5 ca (15 tổng) và tài liệu đóng gói.
- CSDL Bộ Nội vụ hiển thị NĐ 30 còn hiệu lực; đối chiếu Phụ lục I trang 1–7. Chưa đối chiếu toàn bộ sơ đồ/mẫu Phụ lục III, lịch sử sửa đổi và quy chế cơ quan.
- Kiểm tra lại 9 tệp, liên kết nội bộ và đoạn hướng dẫn chung; chưa chạy Free/Codex/Claude, chưa duyệt chuyên môn. Giữ tên thư mục nguồn, đổi sang chữ thường khi đóng gói. Không triển khai SK02–SK05 hoặc website.

## 0.4-draft — 2026-12-08
- TASK-005A: SK01 v0.1, tám tệp hướng dẫn, căn cứ, mẫu nhập/đầu ra, checklist, ví dụ, quickstart và 10 ca kiểm thử.
- Đối chiếu bản ký NĐ 30 trang 3–7; chưa xác minh đầy đủ hiệu lực, Phụ lục I, quy chế cơ quan; chưa chạy Free/Codex/Claude, chưa duyệt chuyên môn. SK02–SK05 và website chưa triển khai.

## 0.3.2-draft — 2026-12-08
- TASK-004B: thêm sáu bài B03–B08, bài tập, đáp án và dữ liệu giả lập.
- B01/B02 chưa chạy Free; tiếp tục soạn bản nháp theo yêu cầu, không đóng cổng kiểm thử. B04 mô phỏng OCR; B06 nguồn mô phỏng; B07 chưa cài Skill. Chưa dạy thử, chưa duyệt chuyên môn.

## 0.3.1-draft — 2026-12-08
- TASK-004A-REVIEW: B01/B02 v0.2, hướng dẫn thao tác, tách đáp án, làm rõ chấm điểm và ngoại lệ số liệu.
- Thêm kịch bản 9 ca Free; mới rà soát tài liệu, chưa chạy thực tế hoặc duyệt chuyên môn.

## 0.3-draft — 2026-12-08
- TASK-004A: thêm B01/B02, mỗi bài có giáo trình và bài tập; hai tệp dữ liệu giả lập.
- Rà soát cấu trúc, liên kết nội bộ và phép tính mẫu; chưa chạy AI Free, chưa dạy thử hoặc duyệt chuyên môn. B03–B08 và website chưa triển khai.

## 0.2 — 2026-12-08
- TASK-003: thêm template bài học, bài tập, Skill, ca kiểm thử, đánh giá, AGENTS.md và quy ước phiên bản.
- Chưa kiểm thử nền tảng hoặc thẩm định pháp lý; chưa phát triển website.

## 0.1 — 2026-12-08
- Khởi tạo cấu trúc V1; lưu nghiên cứu nền tảng và khung pháp lý sơ bộ.

- Bổ sung TASK-006A (08/12/2026): tạo và render 3 fixture cục bộ, ghi hash/thuộc tính; chưa upload nhị phân. Kiểm tra 75 mã ca/70 core, tra cứu metadata pháp lý; chưa validator/đáp án đầy đủ. Không đổi core, không chạy AI.

## Media · TASK-MEDIA-001-DEPLOY — 2026-12-13

- Nhập [bốn bản gốc và đối chiếu SHA-256](media/course-showcase/README.md). Thêm liên kết trang chủ và /gioi-thieu/ với bản HTML đã duyệt. Allowlist kiểm hash trước build. PPTX, PDF và ghi chú không thuộc public.

- 14/12/2026 · [TASK-WEB-009D · Khóa hồi quy SK04 FIX03 và kiểm tra tĩnh](research/TASK-WEB-009D-qa.md) — phát triển trước, hoãn Free, Excel thủ công và UAT. Chưa nghiệm thu.

## TASK-WEB-013D · 14/12/2026 · SK03 v0.3 draft

Thêm ứng viên riêng, kiểm chứng ngoại tuyến, sáu nguồn giả lập, ba mẫu Word/PDF và workbook. 108 tổ hợp prompt NOT RUN. [Bàn giao](research/TASK-WEB-013D-handover.md)

## TASK-WEB-013E · 14/12/2026

Khôi phục kho FIX03, thêm v0.4 draft riêng, cổng TSV, 3 workbook và báo cáo. Không thay Toolkit. [Hồ sơ](research/TASK-WEB-013E-handover.md)

## TASK-WEB-013F · 14/12/2026

Thêm SK05 v0.3 draft, 26 quy tắc, đối chứng Word/PDF, sổ Excel và rà chéo. 132 tổ hợp NOT RUN. [Bàn giao](research/TASK-WEB-013F-handover.md)

## TASK-WEB-013G · 14/12/2026

Thêm registry, dashboard local, bộ thử và báo cáo. 384 tổ hợp prompt NOT RUN, SK05 132. [Bàn giao](research/TASK-WEB-013G-handover.md)

## TASK-WEB-013H · 14/12/2026

Runner local dry-run, 128 ca logic, 58 Batch và 4 nhiều lượt. Hai ghi nhận Free NEED REVIEW, chưa gọi API. [Bàn giao](research/TASK-WEB-013H-handover.md)

## TASK-WEB-013J · 15/12/2026

Đối soát 29 lượt NEED REVIEW. Tạo SK01 v0.6, SK03 v0.5, SK05 v0.5 Hybrid DRAFT, Inspector 1.0 và Free Test Lite 2. Bổ sung kiểm tra đầu ra, gói G01 và bộ hồi quy 3 + 5. Bảo toàn 7/44, 5/36 và FIX03 NOT RUN. Không phát hành. [Bàn giao](research/TASK-WEB-013J-handover.md) · [QA](research/TASK-WEB-013J-qa.md).

## TASK-WEB-013J-FIX01 · 16/12/2026

Đối soát và replay 37 phản hồi NEED REVIEW. Tách revision D03, sửa nhận diện ngày, bảng việc, PAGE, thông báo giao diện và trạng thái Lite. Đối chiếu G01 trên gói ghim và ảnh. Giữ core, 7/44, 5/36 và FIX03 NOT RUN. [Bàn giao](research/TASK-WEB-013J-FIX01-handover.md).

## TASK-WEB-013J-FIX02 · 16/12/2026

Tách mục đích, quyền và yêu cầu D03. Lite mặc định FIX02. Giữ core v0.5, toàn bộ nguồn và kết quả FIX01 NEED REVIEW. [QA](research/TASK-WEB-013J-FIX02-qa.md).

- 16/12/2026 · TASK-WEB-014A: chốt vòng tối ưu WEB-013 theo quyết định chủ dự án; bảo toàn 39 phản hồi NEED REVIEW, nợ DEBT-SK03-001, chuẩn bị mở rộng thiết kế, chặn deploy nhánh mới.
- 16/12/2026 · TASK-WEB-014A: 5 bản thiết kế SK06–SK10, 30 tình huống ứng dụng, 60 logic/180 AI NOT RUN, 64 test ngoại tuyến. Không phát hành.

- 16/12/2026 · TASK-WEB-014B: SK06 Meeting Assistant v0.1 draft, 6 tác vụ Hybrid, source index, handoff gate, prompt/HTML/MD/JSON/CSV giả lập. 42 test offline; 72 AI dự kiến NOT RUN. Không phát hành.

## 16/12/2026 — TASK-WEB-014C

SK07 Professional v0.1 DRAFT: kế hoạch, tracker, cảnh báo hạn, lịch trùng, phụ thuộc, tổng hợp số liệu. Tái sử dụng helper SK06, adapter ghim engine và gói review riêng; giữ nợ SK03. 53 unit SK07 (10 integration) và 106 regression A/B thành công. 72 tổ hợp AI NOT RUN; chưa duyệt nghiệp vụ, Office/native; không merge/deploy. [QA](research/TASK-WEB-014C-qa.md).

## 16/12/2026 — TASK-WEB-014D

SK08 Professional v0.1 DRAFT: danh mục nguồn, kiểm phạm vi literal, khoảng ngày khai báo, trích dẫn, nhóm khác biệt và câu hỏi. Reuse helpers SK06/SK07, JSON/MD/2 CSV/hashes và demo nội bộ. 52 unit và 159 regression; 72 AI NOT RUN. Không xác minh pháp luật, không merge/deploy/production, giữ khóa SK04. [QA](research/TASK-WEB-014D-qa.md).

## 16/12/2026 — TASK-WEB-014E

SK09 Professional v0.1 DRAFT: exact-name manifest, cảnh báo thiếu/thừa/trùng/hash khai báo/alias, version/toc và dự thảo bàn giao; reuse SK08 helpers, 53 unit +211 regression, 72 AI NOT RUN. Không mở/đo tài liệu thực, không OCR, không phê duyệt. Không merge/deploy, giữ khóa SK04. [QA](research/TASK-WEB-014E-qa.md).

## 16/12/2026 — TASK-WEB-014F

SK10 v0.1 DRAFT: 6 tác vụ giao tiếp nội bộ, protected fields, đối chiếu lịch cũ/mới, nguồn FAQ/rewrite và checker cấu trúc riêng; 54 unit +264 regression, 72 AI NOT RUN, không phí API. Không gửi, duyệt, phát hành hoặc tạo quy định. Giữ SK04 khóa và DEBT-SK03-001. [QA](research/TASK-WEB-014F-qa.md).

## 16/12/2026 — TASK-WEB-015A

Chốt WEB-014 kỹ thuật. Tổng kiểm kê SK01–SK10 và thiết kế Professional Workspace local-first Hybrid; 36 route đề xuất, 4 recipe, prototype metadata plan-only; 318 hồi quy, 33 unit design, 1 UI mock; không đổi core, không tích hợp website, chưa nghiệm thu, không API/merge/deploy, SK04 khóa. [QA](research/TASK-WEB-015A-qa.md).

## 16/12/2026 — TASK-WEB-015B

MVP 0.1 DRAFT: UI và runner local 30 route, 6 alias chưa nối, 4 recipe điều hướng, không API; [QA](research/TASK-WEB-015B-qa.md).

## 16/12/2026 — TASK-WEB-015C

Office MVP 0.2 DRAFT: xuất Word/Excel/PDF từ result replay-verified của 30 route, source ledger, manifest, launcher xuất cả ba định dạng. Không phí AI API, không merge/deploy, giữ SK04 khóa. [QA](research/TASK-WEB-015C-qa.md).

## 16/12/2026 — TASK-WEB-015D

Workflow Orchestration: job replay, phiếu chuyển giao, adapter ghim, hàng đợi rà soát, UI/CLI local, xuất Office theo bước và tổng hợp, 5 recipe (có 1 recipe danh mục nguồn bổ sung). 0 AI API; SK04 khóa, không merge/deploy. [QA](research/TASK-WEB-015D-qa.md).

## 17/12/2026 — TASK-WEB-015E

Tổng kiểm kê SK01–10, kiểm định liên Skill/Office từ nguồn và output thực; thêm script audit/QA một lần, hồ sơ 7 cổng và UAT tối giản. Không đổi core, engine, web public, bằng chứng AI hay khóa SK04; không merge/deploy. [QA](research/TASK-WEB-015E-qa.md).

## 17/12/2026 — TASK-WEB-016A

Professional Workspace Pilot 0.4 DRAFT: UX local thống nhất, chọn thư mục một lần, 3 recipe ghim, rà soát inline và tiếp tục phiên, Office export/reopen replay-verified; khai báo UAT local không tự nghiệm thu. Không thay schema 0.3, engine, public website, dữ liệu AI hoặc cổng SK04. [QA](research/TASK-WEB-016A-qa.md).

## 18/12/2026 — TASK-WEB-016B

Chủ dự án duyệt điều chỉnh Online First: audit toàn bộ tree/47 PR, thiết kế tích hợp WEB-013–016A vào website đào tạo hiện có, registry plan-only và validator. Không thêm website runtime, chỉ thêm deploy guard nhánh mới. 77 unittest kế thừa, JS contract/UI mock và 14 mutation design qua; chưa kiểm browser parity, native Office/UAT/AI. Giữ production, history và SK04. [QA](research/TASK-WEB-016B-qa.md).

## 19/12/2026 — TASK-WEB-016C

Professional Workspace Online MVP DRAFT: route /workspace trong website Next.js, Web Worker với 3 tác vụ giả lập (SK06 minutes, SK07 tracker, SK10 invite); links local test flag, cổng quyền, SHA và replay; không upload cài đặt, API, tự gửi hoặc duyệt. 18 reference parity, 36 ca từ chối, 77 unittest. Build/lint/typecheck/browser chưa chạy hết do thiếu môi trường. Giữ nguyên registry, engine gốc, 29 nguồn, 13 toolkit, Premium, lịch sử, production và SK04; thêm guard branch. [QA](research/TASK-WEB-016C-qa.md).

## 19/12/2026 — TASK-WEB-016C-FIX01

Tổng audit chiều hướng dự án, bổ sung PROJECT-STATUS/PROJECT-LOG và quy tắc append-only trong AGENTS. Khắc phục leak bundle thử nghiệm khi flag tắt (tái hiện scanner thực), tách tsconfig default/pilot; thêm xem nguồn mẫu trước run, sửa test selector, test lỗi UI timeout/revoke/switch, QA một lệnh và local static 404 server. [Audit](research/TASK-WEB-016C-FIX01-audit.md) · [QA thực tế](research/TASK-WEB-016C-FIX01-qa.md). Giữ lockfile, engine/fixture/registry, 8 bài/30 ứng dụng, cổng SK04, nợ, production. Không phí AI API, không merge/deploy.

## 19/12/2026 — TASK-WEB-016D

Online Skill Bridge draft: thêm view action-handoff (giữ nguyên lý do chặn/điều kiện/ref) và clarify (không suy hạn, không gửi); hướng dẫn 4 bước, danh mục trạng thái 36 task/10 Skill, liên kết B08/UD14 chỉ khi opt-in. Không đổi core, registry, fixture tham chiếu, snapshot, dependency hoặc quyền phân phối. [Thiết kế](research/TASK-WEB-016D-design.md) · [QA](research/TASK-WEB-016D-qa.md).

## 19/12/2026 — TASK-WEB-016D2

Online Skill Bridge draft: thêm SK09 compare/handover và SK10 acknowledge với fixture ghim, full-core parity, số lượng number nguyên và cổng review. Mở rộng trạng thái pilot 8 task và chuỗi dossier, liên kết UD12/UD23, giữ chuỗi giao ban. Không sửa core Python, registry, fixture gốc, snapshot, dependency, production, SK04. [Thiết kế](research/TASK-WEB-016D2-design.md) · [QA](research/TASK-WEB-016D2-qa.md).

## 19/12/2026 — TASK-WEB-016D3

Online Skill Bridge internal draft: mở 4 task SK08 source-list/scope-check/claim-check, SK09 inventory; danh mục nguồn, phạm vi literal, claim/quote/span, khác biệt chưa giải quyết, danh mục khai báo. 12 task pilot, chuỗi nghiên cứu độc lập, UD24/UD25. Giữ registry/engine Python/fixture gốc, snapshot, dependency và SK04. [Thiết kế](research/TASK-WEB-016D3-design.md) · [QA](research/TASK-WEB-016D3-qa.md).

## 20/12/2026 — TASK-WEB-016D4
Bổ sung năm mẫu SK07 Online First trong Workspace nội bộ, dùng cùng hợp đồng Python và Worker xác định. Giữ khác biệt giữa việc có hạn trong kỳ và việc hoàn thành; so ngày mô phỏng, giữ giờ/điều kiện trong nguồn; tách lịch trùng và phụ thuộc chưa xác nhận. Bỏ số mẫu lỗi thời ở Lab. Không sửa core, fixture gốc, snapshot, dependency, khóa SK04 hay production. Không merge/deploy. [QA](research/TASK-WEB-016D4-qa.md).

## 20/12/2026 — TASK-WEB-016D5
Bổ sung bốn bài SK06 trong Workspace thử nghiệm: đối chiếu thời lượng và khung giờ, hỏi để xác nhận, phân biệt kết luận/đề xuất và làm rõ mục chờ sau họp. Kết quả theo fixture ghim và xử lý tại trình duyệt, không gửi, tự duyệt hay chuyển dữ liệu. Giữ fixture gốc, registry, engine Python, dependency, SK04 và production. Không merge/deploy. [QA](research/TASK-WEB-016D5-qa.md).

## 20/12/2026 — TASK-WEB-016D6
Sáu view mới cho SK08/SK09 trong Workspace pilot, dựa metadata và trích dẫn mô phỏng: không kết luận hiệu lực, không chọn nguồn/phiên bản, không đo byte hay suy trang thật. Tách shard theo viewport cho QA dev, giữ mặc định chạy đủ ba viewport. Không đổi fixture/core Python, dependency, khóa SK04 hoặc production. [QA](research/TASK-WEB-016D6-qa.md).

## 20/12/2026 — TASK-WEB-016D7
Nối ba mẫu SK10 cuối trong Workspace thử nghiệm: so giờ cũ/mới, giữ nguyên câu gốc trước khi biên tập, FAQ có trích dẫn. Mở bài tập liên quan từ UD11/UD13 chỉ trong opt-in. Không tự viết lại, gửi, đặt lịch hay kết luận nguồn là quy định. Giữ khóa SK04, engine tham chiếu, fixture gốc và production. [QA](research/TASK-WEB-016D7-qa.md).

## 20/12/2026 — TASK-WEB-016E
Thêm luồng thực hành opt-in cho giao ban, hồ sơ và danh mục nguồn. Soát trước 6 điểm chuyển, khóa 4 điểm ngoài phạm vi. Khôi phục phiên trong tab từ mẫu ghim, không lưu hồ sơ/tệp hoặc đồng bộ. Tải Word/Excel thực từ bản nháp đã qua replay; PDF vẫn tắt. Không đổi Python, dependency, khóa SK04/main/production hoặc phát hành. [QA](research/TASK-WEB-016E-qa.md).

## 21/12/2026 — TASK-WEB-017
Nêu đầu ra của 8 bài ngay đầu trang; thêm lối tắt tới Tự làm và tiêu điểm bàn phím. Đặt chọn AI và prompt thu gọn cạnh phần thực hành. Giữ nội dung, URL, các bước, tiến độ và dữ liệu gốc. Workspace opt-in ưu tiên tiếp tục theo tên phiên; thay phiên có bước chọn riêng. Không đổi core, dependency, khóa SK04 hoặc production. [QA](research/TASK-WEB-017-qa.md).

## 21/12/2026 — TASK-WEB-018 (chuẩn bị)
Thêm hồ sơ cho một lượt thử giao ban giả lập: thẻ người học, hướng dẫn người quan sát, đáp án riêng và phiếu trống. Không đổi mã chạy, dữ liệu mẫu, khóa hoặc trạng thái nghiệm thu; chưa có học viên thực hiện. [Hồ sơ thử](pilot/web-018/facilitator-guide.md).

## Bổ sung ngày 02/01/2027 · Không tăng phiên bản

- 21/12/2026 · [WEB-019A #61](https://github.com/lotrinhaicanban/ai-cong-vu/pull/61) phát hành riêng giáo trình V1.1 Beta tại eec29436d118983730d12b0cd897947ffd06fc49. [Bằng chứng lịch sử](https://github.com/lotrinhaicanban/ai-cong-vu/blob/e90c34f04767eda64fc7643c0f0c41e4a51ddf68/PROJECT-LOG.md). Workspace chưa phát hành.
- TASK-WEB-019A-AUDIT đối soát trạng thái, cổng và nợ, chuẩn bị UAT01 bằng thử khô cục bộ. Chỉ thêm guard nhánh, không thay đổi chức năng. [QA](research/TASK-WEB-019A-AUDIT-qa.md).
