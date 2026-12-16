# Hybrid · Quy trình thao tác
1. Sao chép mẫu JSON vào thư mục mới; chỉ dữ liệu giả lập R-A/R-B. Xác nhận quyền và ngày đối chiếu. Dừng nếu có hồ sơ thật, dữ liệu cá nhân, nghi mật.
2. Nạp text nguyên văn và SHA-256 từ nguồn được phép; ghi metadata, mã đoạn và quote. Không tự gán dữ liệu còn thiếu; giữ null và câu hỏi. Chọn citation, nhóm khác biệt và nhãn review do người vận hành xác nhận.
3. Chạy offline scripts/review.py --confirm-synthetic input.json --task source-list --out output-new. 6 tác vụ độc lập. Xem result.json hoặc draft.md; CSV chỉ phụ trợ. Không cần AI.
4. Nếu cần diễn đạt, chỉ dán prompt.txt tự chứa của đúng view trên nền tảng được phép. Không gửi hồ sơ thật. Checker chỉ kiểm định dạng và chứng cứ; bất kể cấu trúc đúng/sai, người phụ trách kiểm nội dung.
5. Kiểm chính thức do người có thẩm quyền thực hiện: nhận diện cổng cơ quan có thẩm quyền, mở văn bản gốc, kiểm số hiệu, điều khoản, bản cập nhật, ngày, hiệu lực từng phần, điều khoản chuyển tiếp, đối tượng và phạm vi; nếu không đủ chứng cứ giữ UNKNOWN. Bản giả lập không tư vấn pháp luật, không khẳng định thực tế.
6. Chỉ ghi nhận dữ liệu tham khảo để SK01/SK05 xem xét sau; chưa tự chuyển liên Skill hay xuất DOCX/XLSX/PDF. Native, AI thực, nghiệp vụ/pháp lý cần nghiệm thu riêng.
