# TASK-WEB-009F · SK05 và đối chiếu bản trình bày

14/12/2026 · Draft, chờ duyệt. Giữ 7/44 và 5/36. ChatGPT Free, Excel thủ công và đánh giá người học tạm hoãn. Không suy ra nghiệm thu nghiệp vụ từ QA kỹ thuật.

SK05 v0.2 tách bảng kiểm nội dung và bằng chứng trình bày theo từng phiên bản, trang và section. Không kết luận hợp pháp, chữ ký hợp lệ hoặc đúng toàn bộ thể thức. Giữ nguyên R01–R10 và các trường hợp dừng.

## Đối chiếu ngày 14/12/2026

[Cổng Chính phủ](https://chinhphu.vn/?docid=199378&pageid=27160) xác định NĐ 30/2020/NĐ-CP về công tác văn thư. [Giới thiệu của Chính phủ](https://xaydungchinhsach.chinhphu.vn/quy-dinh-ve-cong-tac-van-thu-quan-ly-van-ban-the-thuc-ky-thuat-trinh-bay-van-ban-ban-sao-van-ban-viet-hoa-mau-trinh-bay-van-ban-hanh-chinh-119251023153016706.htm) xác nhận hiệu lực từ ngày ký 05/03/2020 và phân biệt Phụ lục I về thể thức, kỹ thuật, II về viết hoa, III về mẫu. [Chỉ mục Bộ Nội vụ](https://vbpl.moj.gov.vn/bonoivu/Pages/vbpq-toanvan.aspx?ItemID=141142&dvid=320) hiển thị còn hiệu lực, không đủ xác nhận lịch sử sửa đổi đến ngày rà soát. Không mở trực tiếp được trang lịch sử và bản ký qua công cụ web trong lượt này.

Dùng [hồ sơ nguồn](../skills/SK05-kiem-tra-the-thuc/references/legal.md) và [profile](../standards/van-thu/layout-profiles.md) làm mốc đối chiếu, không thay phê duyệt. Kiểm Điều 2 về phạm vi cơ quan, tổ chức nhà nước và doanh nghiệp nhà nước trước áp dụng. Điều 8–9 cho thành phần và kỹ thuật. Giới hạn ở công văn, báo cáo thông thường, đối chiếu mẫu 1.5 và 1.4 tương ứng. Chuyển trách nhiệm kiểm tra và ký theo Điều 12–13 cho người có thẩm quyền, xác minh lại quy chế và văn bản chuyên ngành. Không tự bổ sung căn cứ nội dung.

## Kỹ thuật

Chạy python development/layout.py. F05 khớp hash, đo lề trái 20 mm, Normal Arial, đánh dấu cần đối chiếu. Tệp giả lập SK01 có sáu thuộc tính trang trong khoảng tham khảo. Sai số đọc OOXML 0,03 mm dùng cho kiểm tra kỹ thuật. Chưa đo từng đoạn, chưa xem PDF/Word thực tế. build.py phát hiện liên kết ví dụ ngoài gói, đã thay bằng hướng dẫn nội tuyến và chạy lại validator cho bốn gói cùng 56 khối prompt. check.py WEB-009B giữ nguyên nguồn nền.
