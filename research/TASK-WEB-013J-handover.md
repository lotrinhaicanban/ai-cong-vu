# Bàn giao WEB-013J · 15/12/2026

Nhánh codex/web-013j-hybrid-processing dựa trên PR #32 ở 410f1fc4871e325f6060e0f5f90c37e77d7b668d. Tắt Git deploy nhánh. Giữ production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2. Chưa phát hành, chưa nghiệm thu.

- [Đối soát](TASK-WEB-013J-audit.md), [kiến trúc](TASK-WEB-013J-architecture.md), [đo và đối chiếu quy tắc](TASK-WEB-013J-optimization.md).
- [Inspector](TASK-WEB-013J-hybrid.md), [ma trận Free](TASK-WEB-013J-regression.md), [QA](TASK-WEB-013J-qa.md).
- [Bắt đầu](../development/quality/automation/free-lite/BAT-DAU.txt), [hướng dẫn](../development/quality/automation/free-lite/HUONG-DAN.md), [registry và danh sách ảnh hưởng](../development/quality/registry-013j.json).

| Ứng viên DRAFT | Ca trong phạm vi đánh giá lại | SHA-256 core | SHA-256 tệp prompt | SHA-256 skill.zip |
|---|---:|---|---|---|
| SK01 0.6 | 20 | 35c3aac2dd7c77bc3ba48b8c2678dd0ea72e53277f0070823f10175575e4bdef | dbbe535abe441fb43fe171046ee2083a37535746ea62cb2099f2a1eba68adb67 | b41e4cf528a821b79a191153d65f5c5280eda62e1979c4a319fe3690d8983b8d |
| SK03 0.5 | 36 | 67c912a00041df76252ef2d8b0a4e4e780a751efc67283e8e171ca934a2d5a84 | df675638f37351d4a21c89ae6f2fac47594ca5acbde65d6921f808e3f15e9f3b | e5bb00933426d258d41bf75cdc9aae802c56089afa07855eaf4b82134c2fb25f |
| SK05 0.5 | 45 | d3efabadfe36c1f863e2c9d45ee5a48d017b474120113a789041e40e1374af54 | 462661681e460774149bce0cddb8635d68f07139d40943581c12835a8f83c063 | 2df1524c326124b5518b5db0f5e723115e064e323eb3b17935b26b8b9fb0f5a0 |

Từ gốc repo chạy python development/quality/hybrid/delivery.py với đối số là đường dẫn thư mục bàn giao riêng. Bản AI-Cong-Vu-WEB-013J.zip đã kiểm 47 mục và CRC, SHA-256 d8328b3fe6e84dd446f7f5e319131fd2f849c466ea7606cc11ce26e36e39c148. Không đóng gói runtime hay phiên thật. Máy hiện tại đã có runtime riêng, đã thử khởi tạo Tk và 9 nhóm bằng Python 3.13 cách ly. Chưa xác minh cài mới trên Windows sạch.

Khôi phục bằng cách xuất phiên J, mở bản I nguyên trạng ở commit nền trong thư mục riêng và chọn registry-013i.json. Đối chiếu manifest cũ trước khi dùng. Không ghi đè gói hoặc nhập kết quả J vào I. Không thay đổi các mốc 7/44, 5/36. SK02 v0.3 giữ nguyên. SK04 v0.4 và FIX03 giữ riêng, T13 0/3, T11 0/3 khóa, NOT RUN. Không dùng phép đo để mở khóa.
