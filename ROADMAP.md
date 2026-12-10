# Roadmap V1

- [x] INIT: kết nối GitHub
- [x] TASK-001: lựa chọn nền tảng (bản 0.1, chờ kiểm thử)
- [x] TASK-002: khung pháp lý sơ bộ (chờ rà soát chuyên môn)
- [x] TASK-003: chuẩn hóa giáo trình và Skill (v0.2, template chưa kiểm thử)
- [ ] TASK-004: 8 bài học
  - [x] TASK-004A: B01/B02 (bản nháp 0.1, đã rà soát cấu trúc và phép tính; chưa dạy thử)
  - [x] TASK-004A-REVIEW: rà soát tài liệu, B01/B02 v0.2 và kịch bản Free
  - [ ] Chạy thử Free và rà soát với giảng viên/người mới trước khi nhân rộng
  - [x] TASK-004B: B03–B08 (draft 0.1; chưa chạy thử)
  - [ ] Kiểm thử và rà soát B03–B08; TASK-004 chưa đóng
- [ ] TASK-005: 5 Skill
  - [x] TASK-005A: SK01 bản nháp 0.1, nguồn NĐ 30 đối chiếu trang 3–7
  - [x] TASK-005A-REVIEW: SK01 v0.2 draft; rà soát tài liệu, Phụ lục I trang 1–7, trạng thái CSDL và chuẩn Agent Skills
  - [x] TASK-005A-TEST: chuẩn bị bộ prompt, hướng dẫn, phiếu và tiêu chí; 3/44 ca nền tảng đã chạy; Free T01–T03 đạt (3/14), theo phản hồi người thử
  - [ ] SK01 chạy 15 ca, kiểm tra mẫu Phụ lục III/sơ đồ còn lại, quy chế và duyệt chuyên môn
  - [ ] TASK-005A-TEST: tạm hoãn theo yêu cầu; bảo toàn 3/44 ca đạt, tiếp tục sau khi hoàn thiện bản nháp 5 Skill
  - [x] TASK-005B: SK02 v0.1 draft, 15 ca thiết kế; chưa chạy, chưa duyệt
  - [ ] SK02 rà soát pháp lý riêng và kiểm thử thực tế trong TASK-006
  - [x] TASK-005C: SK03 v0.1 draft, 15 ca thiết kế; chưa chạy, chưa duyệt
  - [ ] SK03 rà soát pháp lý riêng và kiểm thử thực tế trong TASK-006
  - [x] TASK-005D: SK04 v0.1 draft, 15 ca thiết kế; chưa chạy OCR/nền tảng, chưa duyệt
  - [ ] SK04 rà soát pháp lý riêng và kiểm thử thực tế trong TASK-006
  - [x] TASK-005E: SK05 v0.1 draft, 15 ca thiết kế; đối chiếu PL I trang 1–8 và PL III mẫu 1.4/1.5; chưa chạy, chưa duyệt
  - [x] Đủ 5 bản nháp Skill; TASK-005 chưa nghiệm thu
- [ ] TASK-006: kiểm thử nội bộ
  - [ ] 006A: đã kiểm tra tĩnh 75 kịch bản/70 Free, có đáp án riêng, đủ 3 fixture xác minh hash và 5 gói qua skills-ref. Còn xác minh hiệu lực hiện hành/lịch sử ở các nguồn chưa truy cập và quy chế áp dụng. Xem [ma trận và hồ sơ](pilot/TASK-006A/review.md).
  - [ ] 006B: [36 ca Free trọng điểm](pilot/teaching-priority-tests.md), 5 đã có bằng chứng trong tập chọn, 31 chưa chạy; giữ 7/44 SK01, native hoãn
  - [ ] 006C: chạy SK02–SK05 theo nền tảng và chế độ, ghi bằng chứng, sửa và kiểm thử lại; không tính ca bị chặn là đạt
  - [ ] 006D: kiểm thử liên Skill và 8 bài học, người mới/giảng viên, rà soát chuyên môn trước TASK-007
- [ ] TASK-007: lớp thử nghiệm và đánh giá

Website preview phục vụ lớp thử, production chờ duyệt. Mốc 6 tháng chốt sau phản hồi.

## Nghiên cứu bổ sung (ngoài V1, không chặn TASK-006B)
- [ ] TASK-008A: [báo cáo nghiên cứu Skill văn thư](research/TASK-008A-van-thu-skill-review.md) đã tạo; chờ quyền sử dụng, đối chiếu pháp lý/mẫu đầy đủ và duyệt thiết kế. Chưa tích hợp hoặc chạy renderer.

- [x] TASK-008B: tạo 9 tài liệu [văn thư](standards/van-thu/README.md) draft; còn cổng đối chiếu PL II, từng mẫu PL III, lịch sử và duyệt chuyên môn.
- [ ] [Kế hoạch lớp thử nghiệm rút gọn](pilot/teaching-launch-plan.md): Free trọng điểm, rà giáo trình, website Vercel preview, lớp thử; chưa chạy. Giữ 7/44 SK01. Website chỉ xây ở nhiệm vụ riêng, thay đề xuất hoãn cũ nếu được duyệt.

- [x] Rà soát [8 LESSON](curriculum/teaching-review.md) và [đặc tả nội dung website](research/TASK-WEB-001-content-plan.md); chưa dạy thử, chưa xây/deploy.

- [ ] TASK-006B-SK04-V02: hai cổng quyền/Excel, 20 ca v0.2; draft, chờ kiểm thử hồi quy và duyệt; giữ sổ v0.1.


## SK04 v0.3 — 10/12/2026
Nhánh task/sk04-v03: draft, ba GATE, Canonical Dataset, T01–T25 và T23-B; bằng chứng lịch sử T11/T13/T11-R lưu trong sổ v0.3; Excel chưa kiểm thử, chưa nghiệm thu hoặc merge. Kế hoạch cơ sở 36 lượt cộng biến thể; T11/T13/T23 mỗi ca 3 lần độc lập. Không chuyển PASS lịch sử.

### TASK-006B-SK04-V03-FIX01 — 10/12/2026

Đồng bộ hợp đồng đầu ra T11-R về ID đầy đủ, giá trị chuẩn từng ô và phạm vi tổng. Khôi phục baseline Unicode T23-B theo hồ sơ bàn giao. Giữ SK04 v0.3 draft và ba sổ lịch sử. Hồi quy FIX01, native, ảnh và Excel thực tế cần bằng chứng mới.

### TASK-006B-SK04-V03-FIX02 — 10/12/2026

[Hồi quy T11 trên FIX01](skills/SK04-so-hoa-trich-xuat/tests/regression-fix01.md) ghi 2 FAIL, 1 đạt tiêu chí quan sát và 0 PASS chính thức. FIX02 yêu cầu tự cách ly dòng nguy hiểm và hoàn tất đầu ra đủ điều kiện trong cùng lượt; khi TSV có trường số lượng hoặc số trang tài liệu, bắt buộc báo hai tổng theo phạm vi. SK04 v0.3 vẫn draft. FIX02 chưa chạy ChatGPT Free hoặc Excel thực tế.

### TASK-006B-SK04-V03-FIX03 — 10/12/2026

[Hồi quy FIX02](skills/SK04-so-hoa-trich-xuat/tests/regression-fix02.md) ghi nhận ba lượt tự cách ly và báo hai tổng toàn phạm vi, còn thiếu sót về vị trí nguồn, tổng phụ hoặc tiêu đề TSV. FIX03 bổ sung OUTPUT CONTRACT cho bảng chuẩn, đối chiếu từng ô, thống kê, TSV và tự kiểm. SK04 v0.3 vẫn draft, hồi quy FIX03 NOT RUN, chưa có bằng chứng Excel thực tế.
