# WEB-016D4 — QA kỹ thuật
20/12/2026 (+07). Chạy `python development/online-first/qa-web-local.py --evidence-dir <thư-mục-mới-ngoài-repo>` với Node 22.24.0, lockfile hiện hành, Python và Chromium 158.0.8127.0 cục bộ. Không commit log thô, ảnh, Office hay ZIP.

| Phép kiểm | Kết quả thực |
|---|---|
| Bộ tham chiếu | 98 ca khớp toàn bộ core, SHA đầu vào và chạy lại nhất quán; 40 ca mới cho năm tác vụ SK07 trên tám ngày mô phỏng. |
| Đầu vào bị chặn | 103 ca qua, gồm 20 ca mới: quyền, ngày lỗi, trường ngoài phạm vi và fixture bị sửa. |
| Worker và hồi quy Python | 5 kiểm tra + kết thúc worker; 77/77 unittest. |
| Mã nguồn, nội dung | Lint/typecheck và kiểm định ghim qua; 29 nguồn snapshot và 13 toolkit. Không thêm dependency. |
| Tuần/bàn giao | Trong kỳ 14–20/12 có NV-A/B/E/H, chỉ NV-B hoàn thành theo nguồn; NV-C thiếu hạn, NV-D ngoài kỳ, NV-F/G chờ rà. |
| Rà hạn | NV-H ở ngày 19/20/21 lần lượt chưa tới hạn/tới hạn/quá hạn cần rà; giữ 16:00 và “nếu đủ nhãn”. Chỉ tính theo ngày. |
| Lịch/phụ thuộc | Duy nhất L1/L2 trùng 15 phút tại P1. NV-D vẫn chặn, vì NV-F chưa xác nhận. Không tự đổi lịch hoặc giao việc. |

Lần chạy đầu dừng ở hồi quy Python do bản sao QA thiếu catalog và template Office ghim; bổ sung tệp từ đúng commit rồi chạy lại. Wrapper dùng Chromium dev độc lập do trình duyệt hệ thống thiếu binary và máy không truy cập được CDN tải mặc định. Không thay mã nguồn đã ghim để nới cổng.

**Bản mặc định:** build và 6 smoke trình duyệt qua. Scanner kiểm 83 tệp, 0 marker engine/bridge pilot; đủ 13 toolkit đúng hash, SK04 ZIP/TXT trả 404. Hồi quy course/lab/library/toolkit/multi-AI/Beta: 252 lượt render, 166 liên kết; không sửa snapshot, bộ nguồn 29 tệp đã xác minh riêng.

**Bản pilot:** build cục bộ với cờ opt-in qua; scanner kiểm 85 tệp, 2 marker engine, có marker bridge, 13 toolkit đúng hash, không có chữ ký quickstart SK04. Default không tải gói này.

Smoke riêng cả năm tác vụ ở 390 và 1440 px: 10/10 lượt qua; kiểm quyền, nguồn hiện sau xác nhận, nội dung trọng tâm của từng view, không tràn ngang hay request ngoài và xóa kết quả khi bỏ xác nhận. Ảnh báo cáo 390 px phân biệt 4 việc trong kỳ và 1 hoàn thành; phần chi tiết còn dài và có mã kỹ thuật, để WEB-017 xử lý. Không phải nghiệm thu học viên.

**TECHNICAL_OK_SCOPE, wrapper exit 0 lúc 18:37 ICT:** 108/108 lượt Chromium (6 mặc định + 17 tác vụ × 3 viewport × 2 theme = 102 pilot). Kiểm tra 5 tình huống Worker lỗi/chậm, thu hồi quyền và đổi tác vụ đều qua; không nhận kết quả cũ. Hai đường tải SK04 tiếp tục 404. 0 request/phí AI API. Không kiểm thử học viên, AI thực, Office native hay nghiệm thu nghiệp vụ. Không merge/deploy.
