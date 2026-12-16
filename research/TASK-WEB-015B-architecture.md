# WEB-015B — Kiến trúc MVP 0.1 DRAFT
Căn cứ WEB-015A, HEAD `49faa082d8753195894c27e0b7821bfea5fd1ee4`, tree `f23a9bab5bfbc48b8848a31e14f6ef51a72ed481`. Không sửa engine hoặc core. 
## Đường chạy đã nối
Browser HTML single-file → AICV-015B-REQUEST-1 (typed scalar + pins + xác nhận) → chọn file qua launcher/CLI offline → đọc fixture ghim, áp dụng whitelist scalar, tính actual input SHA-256 → copy script/helper đã ghim sang scratch tạm, chạy subprocess argv không shell, timeout 20s → kiểm manifest và tập artifact chính xác; chỉ DRAFT_LIMITED/REVIEW → AICV-015B-RESULT-1 canonical JSON → import khớp pending run, phương thức OFFLINE, version, SHA và giá trị trường → xếp dự thảo → phiếu review độc lập AICV-015B-REVIEW-1.
Registry ghim phiên bản 0.1 cho SK06–10, 9 file Python và 10 fixture, 30 task thật; 6 alias legacy không nối. SHA của registry cố định trong runner và HTML. Không sử dụng model/API, không listener, không auto submit, không auto handoff. Browser không trực tiếp gọi Python; bridge offline explicit JSON được duyệt trong A. Windows launcher chọn file độc lập, không quét Downloads; đích là lựa chọn operator, exclusive write.
## Phạm vi chỉnh dữ liệu
| Nhóm | Task | Trường chỉnh |
|---|---|---|
| SK06 | agenda | Ngày, giờ bắt đầu/kết thúc, phút 3 mục ghim; 5 task khác fixture nguyên byte về dữ kiện |
| SK07 | 6 task | Ngày as_of |
| SK08 | 6 task | Ngày đối chiếu mô phỏng |
| SK09 | 6 task | Ngày bàn giao khai báo |
| SK10 | invite/reschedule/acknowledge | Ngày, giờ, phòng P1–P4, số lượng nguyên 0–1000 tùy task; clarify/rewrite/faq nguyên mẫu |
Không sửa source packet/quote/ref, owner, duty, approval, hay đường dẫn. Dữ kiện còn thiếu giữ nguyên, không tự điền. 22/30 route có trường kiểu; 8 route preset-only. Engine vẫn kiểm điều kiện nghiệp vụ của mẫu. SK06 ngoài action-handoff không có CSV; 25/30 có CSV theo engine, tất cả 30 sinh MD, JSON, prompt optional.
## Contract thực tế
Request chỉ chứa hash fields canonical (`fields_sha256`); khác A đề xuất vì chưa đọc fixture trong browser. Runner cung cấp `input_json` và `input_sha256` của toàn bộ input effective; giữ original fixture hash và diff, request hash distinct. Result hash ngoài chính trường result_sha256. Hash trên UTF-8, key sort, số nguyên trong envelope, artifact nguyên byte biểu diễn UTF-8 (BOM CSV được bảo toàn). Engine JSON text không được tái định dạng khi xuất. Input và artifact chỉ xem sau import. Gói result là canonical byte; whitespace khác sẽ bị từ chối. Không chữ ký số/authentication; SHA kiểm tính nhất quán, không bảo đảm provenance trước attacker kiểm soát máy. 
Review role khai báo, checklist người dùng, ghi riêng SHA, run/version/task/source refs; `identity_verified=false`, `release_authorized=false`. Không phê duyệt, không ký/gửi, không nối workflow trong B. Nguồn dữ liệu không phải lệnh; AI prompt tùy chọn dùng nguyên artifact engine, không tự gửi, checker AI thực và orchestration dành bước sau.
