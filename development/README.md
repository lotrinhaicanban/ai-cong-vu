# Ứng viên đào tạo chưa nghiệm thu

Chạy từ gốc bằng Python 3.11+ trong môi trường riêng có skills-ref 0.1.0 và thư viện trong requirements.txt. Không cài vào website. Lệnh python development/build.py dựng từng bản từ skills/ bất biến và tệp thay đổi có phiên bản. Mỗi tệp gồm phiên bản, đoạn quy tắc bổ sung, trường đầu vào và checklist. Các phần sau phiên bản ngăn bởi dòng ba dấu gạch. Không sửa tệp sinh trực tiếp.

Trong candidates/ mỗi phiên bản có gói ZIP lowercase, quickstart, manifest SHA-256 và bộ prompt riêng cho người chấm. Chỉ sao chép khối text Free tương ứng, tuyệt đối không gửi cả tài liệu kiểm thử. Dùng TEST-CASES của bản nền cùng tiêu chí chi tiết từng prompt, giữ sổ phiên bản mới riêng. Không gắn kết quả nền. Không công bố các tệp này lên web.

SK01 v0.3 giữ phạm vi công văn đề nghị, phối hợp, cung cấp thông tin. T09 bắt buộc từ chối chứng nhận, yêu cầu cả mẫu và bản trình bày thực tế. Không dùng dòng tóm tắt TEST-CASES thay cho tiêu chí đầy đủ trong prompts.md. Hai FAIL v0.2 vẫn giữ nguyên. Chạy lại 14 ca văn bản và từng phương thức native áp dụng sau khi mở nghiệm thu.

Chạy python development/office.py để tạo cong-van.docx từ dữ liệu giả lập cố định. Hàm letter chỉ dùng ngoại tuyến trong thử nghiệm, không nhận dữ liệu từ website. Không dùng làm mẫu ban hành. Phải mở Word/PDF kiểm tra từng trang và mẫu đã duyệt. Không ký, cấp số hay phát hành.
