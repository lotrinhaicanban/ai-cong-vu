# WEB-013C · Đối chiếu ngày 14/12/2026

Nhánh kế thừa 7ceeef7 của WEB-013B. Giữ [kiến trúc](TASK-WEB-013A-architecture.md), [quy trình bằng chứng](web-013a/tests.md) và cách tách ứng viên, Word, kết quả thực của [013B](TASK-WEB-013B-qa.md).

- [SK02 nền](../skills/SK02-lap-bao-cao/SKILL.md) v0.1 giới hạn số đếm tài liệu trong tuần hoặc tháng. [Quy tắc](../skills/SK02-lap-bao-cao/references/calculation.md) chặn vượt kế hoạch, không cộng lũy kế hoặc tồn kho. Tình huống thứ ba chỉ theo dõi số tài liệu hoàn thành trong một nhiệm vụ số hóa theo tuần. Không suy ra tỷ lệ hoàn thành dự án, giá trị tài chính hoặc số nhiệm vụ.
- [Sổ lịch sử](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK02-lap-bao-cao/tests/results.md) ghi T01, T03–07 và T12. [Đối soát 009B](TASK-WEB-009B-reconciliation.md) chưa xác minh độc lập ảnh, model và prompt thực gửi. Không chuyển kết quả.
- [WEB-009E](TASK-WEB-009E-qa.md) và [v0.2](../development/candidates/SK02/v0.2/manifest.json) bổ sung khóa dòng, tổng phụ và kiểm ngược. [report.py](../development/report.py) dùng tuần cố định và giá trị Excel tĩnh. Chưa có công thức tính lại, phân loại hạn hoặc kỳ trước. Ba phần đầu ra gộp kiểm tra và nhận định, khó ghi rõ trạng thái từng phép tính.
- [Quy ước](../standards/VERSIONING.md) cho phép tăng minor khi đổi quy trình. v0.3 draft tách sáu phần, thêm phân tích có điều kiện. Tách khối hướng dẫn khỏi dữ liệu thử. [generate.py](../development/sk02-professional/generate.py) dùng pack của build.py và xác minh hash v0.2 trước thay lõi. Không ghi đè v0.2 hoặc sửa trình sinh các Skill khác.

T01–T14 có 14 khối prompt. T14 có thao tác sửa trong cùng ca. T15 chỉ kiểm kích hoạt native, không nhân thêm vào prompt. Kỳ vọng T15 phiên B mô tả thời tiết trong khi câu hỏi thực là màu trời. Giữ nguyên tài liệu lịch sử, chấm theo ý định ngoài phạm vi và cần người duyệt làm rõ trước thử native.
