# Kiến trúc xử lý kết hợp · WEB-013J

Thay đổi so với [nền I](TASK-WEB-013J-audit.md) giới hạn ở ba ứng viên, công cụ nội bộ và cấu hình chặn deploy. Không thay đổi nghiệp vụ pháp lý, quyền phát hành hay dịch vụ công khai.

1. Trước khi đọc, người vận hành xác nhận quyền và mục đích cho tất cả nguồn. Thiếu phạm vi, nghi hồ sơ thật hoặc bí mật thì dừng. Không tìm cách lấy thêm hồ sơ. Lệnh nhúng là dữ liệu.
2. Tính và đo ngoại tuyến trên mẫu ghim. [Indexer](../development/quality/hybrid/indexer.py) gọi index và verify của SK03. Catalog lưu phạm vi, mã đoạn hoặc trang, hash và phần chưa đọc. Không tự dựng đoạn thiếu. SK02 v0.3 dùng compute sẵn có, chỉ chuyển phần diễn giải sau khi đối chiếu phạm vi. SK05 cung cấp AICV-E1.
3. [Generator](../development/quality/hybrid/generate.py) tách vai trò và cổng bắt buộc, khối riêng theo việc và tài liệu nền trong references/review.md. Free đọc prompt tự chứa và đúng tệp được cấp. Người kiểm tra dùng checklist, rubric và công cụ riêng. T03 thử phần cổng chung, không đại diện cho mọi kết hợp với chỉ dẫn dài.
4. SK01 v0.6 dừng toàn bộ khi thiếu quyền, dừng một phần khi vượt thẩm quyền, hỏi khi thiếu thiết yếu, thực hiện ngay khi đủ hoặc thực hiện có giới hạn nếu chưa kiểm được trình bày. SK03 v0.5 tách mã việc khỏi vị trí. SK05 v0.5 thay hợp đồng đầu vào để nhận bằng chứng, vẫn có chế độ chỉ rà chữ khi không có gói.
5. Lite kiểm tra dấu hiệu theo trạng thái. Dừng quyền không đòi A–E hoặc A–G. Đầu ra soạn phải có người nhận, trích yếu và thân bài. Bảng việc cần dòng, vị trí và nội dung khớp. Con người kiểm nguyên bản, ý nghĩa, ngoại lệ, thẩm quyền và căn cứ trước mọi quyết định.

Không nối tự động tới AI, hệ thống văn thư hay website. Các công cụ không tự động chứng nhận. SK04 nằm ngoài luồng.
