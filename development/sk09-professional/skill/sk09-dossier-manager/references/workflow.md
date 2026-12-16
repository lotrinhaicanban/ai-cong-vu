# Quy trình Hybrid
1. Sao chép mẫu JSON và xác nhận dữ liệu giả lập. Không nhập hồ sơ thật hoặc đường dẫn; tên chỉ là basename hiển thị. Danh mục dự kiến và nhận khai báo là hai danh sách độc lập.
2. Nhập metadata nguyên văn, hash khai báo hoặc null. Ghim nguồn metadata bằng SHA-256 (không phải hash tài liệu); chỉ cung cấp quote/ref đúng nguồn nếu có. Chưa biết chủ thể, phiên bản, trang hoặc trạng thái thì để trống/unknown; không bịa.
3. Chạy offline scripts/dossier.py --confirm-synthetic input.json --task compare --out output-new. Xem result.json, draft.md, inventory.csv, comparison.csv, manifest và prompt. Không mở tài liệu được liệt kê, không sửa nguồn.
4. Các cảnh báo thiếu/thừa/trùng hoặc alias cần người phụ trách đối chiếu, không tự xóa. Khi xem phiên bản và mục lục, giữ nhãn/trang do người vận hành cung cấp, không suy bản chính thức hoặc trang cuối. 
5. Nếu dùng AI, chỉ dán prompt đúng tác vụ chứa metadata giả lập được phép; AI không có quyền truy cập tệp. Checker cấu trúc không thay kiểm duyệt nội dung.
6. Người phụ trách mở bản gốc bằng công cụ được cơ quan cho phép, tự xác nhận quyền/metadata/hash byte thực, biên bản giao nhận, bản chính thức và quy định lưu trữ. SK09 không xác nhận đã đủ điều kiện, không OCR, không thay SK04; không gửi hoặc giao nhận tự động. Office/native và nghiệm thu để mốc riêng.
