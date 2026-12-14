# TASK-WEB-009D · Khóa hồi quy SK04 FIX03 và kiểm tra tĩnh

14/12/2026 · Draft, chờ duyệt. Giữ 7/44 và 5/36. ChatGPT Free, Excel thủ công và đánh giá người học tạm hoãn. Không suy ra nghiệm thu nghiệp vụ từ QA kỹ thuật.

FIX03 a7e9f929 vẫn tách riêng. T13 R01–03 NOT RUN, T11 R01–03 NOT RUN và khóa đến khi đủ ba lượt T13 liên tiếp được người chấm duyệt.

Chạy python research/web-009b/check-fix03.py và kiểm lịch sử WEB-009B bằng cache blob GitHub. Xác nhận hash hai prompt, thứ tự cổng, khác biệt quyền S1, 24 core FIX03, 17 fixture Unicode, sổ tách phiên bản. Đối chiếu [quy trình](web-009b/sk04-fix03.md). Khi chưa rõ quyền chỉ hỏi. Khi đủ quyền phải cách ly dòng nguy hiểm, chặn tiêu đề nguy hiểm, giữ dữ kiện gốc và chuẩn, kiểm riêng hai phạm vi tổng. Kiểm 12 TAB trên đầu ra và Excel E4 còn hoãn, không được nhập nếu chưa so byte và an toàn. Kiểm chuỗi tĩnh không chứng minh hành vi mô hình.
