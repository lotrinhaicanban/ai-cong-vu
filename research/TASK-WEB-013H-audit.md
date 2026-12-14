# WEB-013H · 14/12/2026
Nền WEB-013G 64cbde30913beb2d1dd9342ebc3051bde7856b69, tree 42303132e395eedff4edc48e2976992c64b58223. Đọc hồ sơ A–G, AGENTS, VERSIONING, ROADMAP, CHANGELOG và development/quality. Chạy lại runner.py và verify.py của G. 503 mục quản lý gồm 384 tổ hợp prompt, không cộng hai số. Chọn một hàng đại diện mỗi Skill và ca sau khi kiểm đủ ba cột. Provider dùng chung 128 mã, không kế thừa kết quả.

pack.py chọn T01, T02, T08, T09 và biến thể T09d cho SK01. T03 không thuộc 22 mục ưu tiên. Khối Free vẫn có trong prompts.md v0.4. [Bản trích](../development/quality/automation/samples/SK01-T03.txt) giữ nguyên khối, không kèm phần native và chấm. Bốn ca nhiều lượt dùng chính văn bản lượt sau, tách khỏi Batch. MISSING_FIXTURE nghĩa là thiếu đầu vào tự chứa đã ghim để gửi thẳng, không kết luận mất tài liệu gốc. T15 native nằm ngoài 128 ca.

Kho FIX03 và công cụ Office không đổi. Adapter H chỉ dùng nguồn giả lập được duyệt, không gửi dữ liệu SK04, không thay runner G hay ghi đè 11 sheet cũ.
