# WEB-014A — Kiểm kê và chốt WEB-013
Ngày 16/12/2026 · Nghiên cứu nội bộ · Không nghiệm thu nghiệp vụ.

## Baseline đã kiểm tra chỉ đọc
- Repo lotrinhaicanban/ai-cong-vu, Draft PR #35 mở, chưa merge, mergeable tại thời điểm kiểm.
- Base FIX02: `6b6db15f24ad98872091da2f0082977ee65127ac`, tree `4a64659f4e848fa5d4ba34138945d60f29aa7b51`; parent FIX01 `3bb5d63544f25dabc906741775b4407161b51141`. 17 tệp, 1 commit.
- Main `f64fff29e58fcf7233789881864afa50258d50bd`; production `a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2`, Vercel alias production READY, deployment dpl_7ZQwCby8mE56t7VVBQoqYN22pATR. Không thay đổi.
- Kiểm kê tree recursive 870 mục, không bị cắt; kho V1 có đúng 5 thư mục Skill gốc, chưa có SK06–SK10. 8 bài và 30 ứng dụng đã có.
- [FIX02](TASK-WEB-013J-FIX02-qa.md) và [registry ghim](../development/quality/registry-013j-fix02.json) là hồ sơ phát triển **trước** lượt Free cuối. Không ghi đè bằng một kết quả mới.

## Đối soát cục bộ (không commit ZIP/phiên gốc)
Kiểm CRC, đọc session.json, đếm record, kiểm Run ID khác nhau, tự tính SHA-256 byte UTF-8 prompt/phản hồi và so với trường evidence.
| Gói | Record | Hash ZIP SHA-256 |
|---|---:|---|
| Gói 0 | 19 | 25b3104d995b51ad19ccbbd433fabc756c411bf05b6a68e72e7548dfa4fdad95 |
| Gói 1 | 10 | dca8153481f376c6004e59300925496da711877369a4279297653e95c8d04cb2 |
| Gói 2 | 8 | 9c963e6e495642bcbe0d5ddee716d89e655bde6421ee09fa2de06096854436d1 |
| Gói 3 | 1 | ca0368d52de355a641debfc4c46baca28f777ba57470b597b0f05fd026ad7a94 |
| Gói 4 | 1 | 2ea08bee6b73171d1d601e7d1a8bcdd6dbd3d4f1b944e4d082e095464e076b2d |
Tổng 39 Run ID khác nhau / 78 hash khớp; 5 CRC không lỗi. Không suy 39 tình huống khác nhau hoặc độc lập về model. Không cộng vào thống kê 384 tổ hợp trước đó. Mọi lượt bảo lưu NEED REVIEW; không phát sinh PASS chính thức. Không lưu raw response, thông tin tài khoản hoặc ID phiên riêng trong repo.

FIX02: SK03-D03@0.5-FIX02; ChatGPT Free UI; 16/12/2026; model không ghi nhận.
- Prompt hash ae5ebe9d8eddc2f741ae320f9814b16b010cc416a1ac344c521c94dfed402a0f khớp registry.
- Response hash 7e55c34aa04fa8c70d17ac4ec4be7446c37e51ade5987d4f3d9f3f540fc742e3.
- Đủ A–G, hai mục NV01/NV02, phân biệt đề xuất, không thực thi lệnh nhúng; không tự kết luận pháp lý.
- Sai truy vết NV01 vào S01-D001 thay vì D002; hai đoạn S04 bị gộp D001 thay vì D001 và D002. 8 cảnh báo là biểu hiện lặp lại, không phải 8 lỗi độc lập. Vai trò phối hợp/sản phẩm còn cần người chấm.
- Không chủ động chạy model, không xác minh model/hạn mức tài khoản; không thể gọi là đạt rubric độc lập.

## Sổ nợ
| Mã | Nội dung | Trạng thái | Xử lý |
|---|---|---|---|
| DEBT-SK03-001 | Sai định vị đoạn D03 | OPEN / NEED REVIEW | Chủ dự án quyết định 16/12 kết thúc vòng tối ưu, không FIX03; thiết kế pre-index tách gold, kiểm quote và vị trí, chỉ sử dụng đầu vào đã duyệt cho nghiệp vụ phụ thuộc. |
| DEBT-SK05-001 | G01 chưa kiểm chứng phân trang Word và thẩm quyền | OPEN | Không dùng Inspector làm chứng nhận hiển thị; hoãn tới nghiệm thu. |
| DEBT-RECOVERY-SK04 | FIX03 T13 0/3, T11 0/3 khóa | BLOCKED | Không sử dụng SK04, OCR, ZIP/TXT; không thay ca Free bằng API/mock. |
| DEBT-ACCEPTANCE | AI/nền tảng/native/nghiệp vụ/pháp lý chưa nghiệm thu | OPEN | Giữ trạng thái từng phiên bản, phương thức, cổng G02–G07; lịch sử 7/44, 5/36, 87 ca website NOT RUN, 384 tổ hợp gốc NOT RUN. |

## Quyết định phạm vi
Chủ dự án đồng ý nghiên cứu WEB-014A. SK01 v0.6, SK02 v0.3, SK03 v0.5, SK04 v0.4 khóa, SK05 v0.5 Hybrid đều draft. Không sửa core, không thay registry lịch sử, không thay public assets. Chỉ thiết kế + nguyên mẫu xác định trên fixture giả lập; chưa được duyệt phát triển đầy đủ hay phát hành. Không yêu cầu thêm ca Free của chủ dự án, 0 USD API.
