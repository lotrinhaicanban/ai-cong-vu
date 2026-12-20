# WEB-016E — QA kỹ thuật
20/12/2026 (+07). Node 22.24.0, Playwright 1.66.1/Chromium 158.0.8127.0, Python và thư viện đọc Office cục bộ. Dữ liệu giả lập, localhost; không phí AI API. Chỉ ghi số liệu tổng hợp, không commit tệp tải hay log thô.

| Kiểm tra | Kết quả thực |
|---|---|
| Luồng Python ↔ TypeScript | 3/3 nháp, 6 lần chuyển sau rà soát; 9/9 core đầy đủ và SHA đầu vào khớp, đối chiếu mục giữ lại, replay giống khi khôi phục. |
| Cổng luồng | 61 ca từ chối: quyền, bốn cạnh khóa, SK04, luồng/cạnh lạ, mất hoặc sửa phiếu, trạng thái phiên sửa hoặc ký nhận cũ, và xuất trước đủ bước. |
| Dữ kiện | Giữ M05 và nợ SK03; nhập đúng NV-H, chỉ hỏi hai trường thiếu của NV-C. 7 lượt nhận khai báo không có ngày nhận hoặc xác nhận duyệt. Hai tên nguồn có trích dẫn; giữ S03, 0 tệp nhận. |
| Office độc lập | 6 tệp Word/Excel được đọc lại bằng python-docx/openpyxl, so toàn bộ đoạn/cell, SHA, kiểm ZIP, XML và không công thức/liên kết ngoài. Tạo lại cùng phiên cho byte giống. PDF tắt và contract từ chối. |
| Hồi quy engine | 154 parity, 184 ca từ chối, 77 unit test, Worker 5 kiểm + kết thúc. Lint/typecheck và 29 nguồn snapshot qua. |
| Build và đảo cổng | Default 83 tệp, 0 marker engine / không capsule; pilot cuối 87 tệp, 3 marker engine; cả hai giữ 13 toolkit, khóa SK04. |
| Chromium kiểm luồng E | 9/9 luồng (3 luồng × 390/768/1440), 18/18 tệp tải thật khớp SHA hiển thị và đọc được độc lập; dữ kiện trọng điểm khớp. Khôi phục nháp đã đủ bước sau reload, phiên sai bị từ chối, bỏ quyền xóa phiên, phản hồi Worker muộn không khôi phục kết quả. 0 request ngoài. |
| Chromium kiểm lại 30 mẫu D7 | 186/186 lượt: 6 mặc định và 180 pilot (390/768/1440 × light/dark). 8 thử lỗi Worker của D7. |
| Hồi quy mặc định | Sáu bộ course/lab/library/toolkit/multi-AI/Beta qua; 252 lượt render và 166 liên kết riêng; hai URL SK04 ZIP/TXT tiếp tục HTTP 404. Các lượt quá thời gian mặc định trong lúc chạy song song được thử lại với script không đổi; không tính là lượt đạt. |

**TECHNICAL_OK_SCOPE** · Chạy các thành phần của `qa-web-local.py` theo nhóm để tách hồi quy và tích hợp. Bản pilot cuối dùng cùng mã luồng, bổ sung trường lề OOXML Word trước kiểm tải thật. Không mở Word/Excel desktop của người dùng; không nghiệm thu nghiệp vụ, Office native hoặc UAT. PDF chưa mở; không giả tệp thay thế. Không merge/deploy hoặc gọi AI API; giữ SK04, D03/G01, 39 NEED REVIEW, lịch sử, main và production.
