# WEB-016D2 — Bàn giao lát quản lý hồ sơ (DRAFT)
19/12/2026 (+07). [Thiết kế](TASK-WEB-016D2-design.md) · [QA](TASK-WEB-016D2-qa.md) · [Nhật ký](../PROJECT-LOG.md) · [Trạng thái](../PROJECT-STATUS.md).

- Base PR #51 / `628c9c825278012d5e970612d494bf15e3bc8d6f`; nhánh `codex/web-016d2-dossier-skill-bridge` (guard false). Không merge/deploy.
- Pilot opt-in /workspace/?task=SK09%3Acompare, SK09:handover, SK10:acknowledge; liên kết UD23/UD12. 3 bước mẫu độc lập, không truyền dữ liệu (016E). SK09 không đọc file thật, chỉ đối chiếu metadata/hash khai báo trong fixture; không xác minh đủ/nhận thực/duyệt. SK10 soạn ghi nhận nhận tài liệu độc lập với count và date, không xác nhận kiểm/duyệt hoặc gửi. 
- 8/30 candidate technical pilot, 22 chưa nối, 6 alias chặn, SK04 khóa. Không API, không tài khoản AI bắt buộc, không cài app, không upload. Không thay đổi production, main, nguồn snapshot, engine Python, registry gốc hoặc lockfile.
- Đề nghị lát kế tiếp: SK08 source-list, scope-check, claim-check + SK09 inventory; ưu tiên đối chiếu nguồn và hồ sơ tham khảo, không mở khóa nợ SK03/05. Chỉ thực hiện khi chủ dự án duyệt. WEB-016E mới truyền dữ liệu/Office; WEB-017 cải thiện giao diện và nội dung học; WEB-018 pilot người học.
- Giữ 7/44, 5/36, 39 NEED REVIEW, 384/180/360 NOT RUN độc lập; D03/G01 và SK04 T13 0/3, T11 0/3 khóa. Không có nghiệm thu AI, native/Office, UAT, chuyên môn, pháp lý hoặc phê duyệt phát hành.
