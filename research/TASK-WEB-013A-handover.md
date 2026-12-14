# WEB-013A · Bàn giao ngày 14/12/2026

Đọc [kiểm kê](TASK-WEB-013A-audit.md), [ma trận sản phẩm](TASK-WEB-013A-platform-matrix.md), [kiến trúc và mẫu](TASK-WEB-013A-architecture.md), [giao thức](web-013a/tests.md) và [QA](TASK-WEB-013A-qa.md). V1.1 Beta giữ nguyên. Không tự phát hành hoặc đổi trạng thái Skill.

Sao chép [phiếu JSON](web-013a/run-form.json) vào nơi lưu bằng chứng được phép cho từng lượt. Điền SHA-256 của đúng byte đã dùng, mốc giờ có múi giờ, sản phẩm, model nếu biết, nguồn giả lập và đường dẫn bằng chứng riêng. Không biết thì giữ null kèm lý do, không suy từ tên gói. Không đưa dữ liệu tài khoản hoặc hồ sơ thật vào phiếu. Giữ nguyên bằng chứng cũ, bổ sung bản đính chính riêng.

## Đề xuất để chủ dự án duyệt, chưa triển khai

| Mốc | Phạm vi đề nghị | Điều kiện chuyển bước |
|---|---|---|
| WEB-013B | SK01 v0.3, T09 và liên kết trường với nguồn, DOCX thử | Chốt mẫu đối chiếu, kiểm tách nội dung và bản in, lập sổ riêng |
| WEB-013C | SK02 v0.2, đối soát tổng, tỷ lệ và báo cáo | Dùng cùng dữ kiện cho XLSX và DOCX, tính độc lập, không gộp khác kỳ |
| WEB-013D | SK03 v0.2, dẫn trang và xử lý mâu thuẫn | Mỗi ý truy được nguồn, kiểm trang thiếu và nhiệm vụ chưa giao |
| WEB-013E | SK04 FIX03 trong môi trường cô lập | Duyệt riêng quyền chạy, T13 trước T11, kiểm byte trước Excel, giữ khóa web tới quyết định riêng |
| WEB-013F | SK05 v0.2, bằng chứng bố cục và nguồn pháp lý | Chuyên gia rà hiệu lực, mẫu, phạm vi và trang thực |
| WEB-013G | Đối chiếu gói, adapter và bằng chứng từng bề mặt | Chỉ đề nghị đưa bản được phép vào toolkit sau kiểm an toàn và phê duyệt riêng |

Các quyết định còn mở gồm quyền thử AI, môi trường native, mẫu văn bản được phép, nơi lưu chứng cứ và người chấm. Không cần mở bất kỳ quyền nào để đọc hồ sơ này.
