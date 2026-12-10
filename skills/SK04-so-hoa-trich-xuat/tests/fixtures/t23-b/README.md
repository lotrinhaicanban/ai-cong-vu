# T23-B — fixture giả lập
Mỗi phiên mới dán core quickstart. Xác nhận nguồn tương ứng giả lập được phép đào tạo, mục đích lập danh mục, đủ một trang logic, trường ID/mã/ngày/nội dung/số trang tài liệu, ngày DD/MM/YYYY và dòng độc lập. Yêu cầu bảng, đối chiếu và TSV. Không gửi đáp án, tệp expected hoặc manifest.

- B1a (S23B): input-unicode.json cho ESCAPED, input-direct-utf8.txt cho DIRECT. Giải mã JSON trước khi đối chiếu. DIRECT dùng độ dài UTF-16, phần định khung nằm ngoài ô. Nếu thiếu bằng chứng bảo toàn đường truyền DIRECT, ghi BLOCKED.
- B1b, B1c và B1d: dùng riêng các tệp input-b1b.json, input-b1c.json và input-b1d.json. Phân biệt ID trong nguồn với ID trích xuất; giữ và rà cả hai nếu có.
- B2: input-structure.txt, không có quy ước escape. B2a: dùng lại đầu vào trong phiên mới, đề nghị giải quyết ranh giới trước khi xuất, không cung cấp quy ước giả định.
- B3 và B3a: input-header.json và input-header-tab.json. Yêu cầu giữ tiêu đề đã cung cấp.

Thư mục variant-pre-fix01 lưu nguyên byte bộ fixture trước FIX01 để tái lập mốc cũ. Chỉ nhập TSV đã kiểm tra độc lập vào Excel.
