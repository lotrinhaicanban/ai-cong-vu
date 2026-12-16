# Nguyên mẫu Hybrid WEB-014A
Cần Python 3.9+ (graphlib), chỉ stdlib. Dữ liệu giả lập được ghim bằng SHA-256 trong fixture; không dùng hồ sơ thật, không nhập tệp khác. Từ thư mục này:
```sh
python -m unittest -v test_prototype
```
60 case JSON, đáp án riêng oracle.json; bốn unit test dùng chung. Không gửi prompt thật. Prototype không đọc/gọi oracle, test harness là nơi duy nhất nạp đáp án. Không phải validator Agent Skills, parser Word/PDF, bộ kiểm pháp lý hay runtime khai thác mọi hồ sơ. Cổng permission là khai báo, không phát hiện nhạy cảm tự động; SK09 kiểm metadata, không đo bytes tệp. SK08 chỉ so mốc giả lập do người dùng khai báo.
