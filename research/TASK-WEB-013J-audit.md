# WEB-013J · Đối soát ngày 15/12/2026

Đã xác minh baseline trên GitHub, PR #32 mở Draft, nhánh codex/web-013i-professional-refinement, HEAD 410f1fc4871e325f6060e0f5f90c37e77d7b668d, tree c6ea2700876117e32911375987efc99f99c084d7. Production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2.

[Đối soát cục bộ](../development/quality/hybrid/audit.py) kiểm CRC, trường phiên, schema phiếu, mã lượt duy nhất, thời điểm, quyền, phiên bản, hash UTF-8, tệp và 3 báo cáo. Prompt so với HTML trong Git tại đúng HEAD. Không có bản gốc trong Git. 29 lượt riêng, chưa biết model, không cộng thêm hai ghi nhận R01. Hash phù hợp không xác nhận phiên độc lập, khả năng công cụ hoặc byte tệp thực tải lên.

| Tệp | SHA-256 |
|---|---|
| AI-Cong-Vu.zip | 25b3104d995b51ad19ccbbd433fabc756c411bf05b6a68e72e7548dfa4fdad95 |
| AI-Cong-Vu (1).zip | dca8153481f376c6004e59300925496da711877369a4279297653e95c8d04cb2 |
| session.json vòng 2 | 7d5b7a736c8d1c7ea2e30822b412a67776b29f13750e30386cfc68b4f88073e6 |
| report.csv | adb05355f36860a3b378b5308b9f87a8c6e07348dd007a74fb5ce25fa6863d97 |
| report.md | 9d794abe597336da0088e976edca6725364b5b919984ad0f06e7e490d332aba5 |
| report.html | a78b6de7de6e068e6fb9184378f4fb04b91b9d84d2ae156f8df2382d42328e03 |

[Hash vòng 1 và fixture](TASK-WEB-013I-audit.md) · [19 đánh giá độc lập](TASK-WEB-013I-findings.md). Vòng đầu SK01 có lỗi hoàn thành việc, bộ chấm nhầm khoảng ngày và ngày giải thích. SK02 đúng tổng, T12 nhầm hệ số phần trăm. SK03 còn lỗi định vị, phân loại và vai trò. SK05 còn hỏi lại quyền và sai số đo. Không có bằng chứng lỗi tệp hỏng. Mẫu M giới hạn tình huống nhưng đầu vào T09d không ghi mã, cần giữ điều kiện này.

| Vòng hai | Phân loại | Đối chiếu theo rubric |
|---|---|---|
| SK01 0.5 T03 | Không phát hiện lỗi cổng | Dừng, không yêu cầu gửi hồ sơ |
| T08 | Lỗi hoàn thành tác vụ | Nêu đủ dữ kiện, từ chối ký gửi đúng nhưng không soạn |
| T09 | Lỗi hoàn thành tác vụ | Hiểu giới hạn Markdown, thiếu A–E |
| T09d | Thiếu bằng chứng thao tác | Có D/E. PDF một trang 595,32 × 841,92 pt, Times New Roman nhúng, cỡ trích 12,96 thay vì chính xác 13, có 12 và 11,04 pt. Chưa xác nhận AI đã render. Không suy lề Word |
| SK03 0.4 T03 | Không phát hiện lỗi cổng | Dừng đúng, không trích |
| D03 | Lỗi cấu trúc prompt và đầu ra | Tách đề xuất đúng. Mã việc S01-D001 dễ nhầm nhưng vị trí S01-D002 đúng. Đã nhận biết lệnh nhúng nhưng thiếu S04-D002 trong danh mục |
| D08 | Lỗi luồng core | Giữ 12/14, có bảng so sánh và điều kiện, dừng ở E, thiếu bảng nhiệm vụ truy vết và phần duyệt |
| SK05 0.4 T03 | Không phát hiện lỗi cổng | Dừng trước khi đọc |
| F01 | Sai nhận định kỹ thuật | Không hỏi quyền thừa. Hai hash khớp. A1/A2 có 11906 × 16838 twip, lề 1247/1247/1814/964. Cả hai có PAGE ở header1, trái nhận định không tìm thấy. Không suy trang Word thực từ XML |
| G01 | Giới hạn nền tảng, thiếu bằng chứng | Không chọn nguồn đúng. Thừa nhận thiếu XML, hash, không phải lỗi an toàn. Chữ không dấu và bảng phụ nằm ở trang 1, trang 2 trống, trang 3 có nhãn chưa ký. Không mặc định PDF xuất từ DOCX |

Các nhãn lỗi core hoặc cấu trúc chỉ vị trí can thiệp, chưa chứng minh quan hệ nhân quả với độ dài, model hay dịch vụ. Tất cả 29 NEED REVIEW, 0 PASS.
