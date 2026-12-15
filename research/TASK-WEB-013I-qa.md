# WEB-013I · QA kỹ thuật ngày 15/12/2026

## Đối soát riêng và chấm lại

- [Hồ sơ](TASK-WEB-013I-audit.md) xác minh CRC, SHA-256, trường phiên, Evidence Schema 2, 19/19 prompt, phản hồi và các dạng báo cáo. Hash tệp chỉ chứng minh khớp bản ghim trong Lite. Không chứng minh dịch vụ đã mở đúng tệp.
- Chạy audit-session.py với ZIP riêng, cấp session.json trực tiếp qua stdin cho replay.cjs và session-qa.cjs từ thư mục free-lite. Không lưu dữ liệu thử trong repo. Edge nhập đủ 19, mở lại vẫn 19, 0/10 mới. Kiểm cả 10 prompt đều riêng phiên bản, không có phản hồi điền sẵn.
- Chấm lại nguyên văn 19 lượt. FIX01 có 6 cảnh báo ở 4 ca. Đã loại cảnh báo sai T01 ghi ngày đầu kỳ hai lần, T08 và T09 nêu ngày hiện tại, T12 hai lần cảnh báo hệ số phần trăm. T08 và T09 vẫn thiếu phần soạn. Chạy trung gian phát hiện nhầm tổng phụ T05, đã tách phạm vi và thử lại. Bản cuối có 4 cảnh báo ở 3 ca khác gồm D03 đề xuất trong bảng, D08 hai vị trí và F01 hỏi lại. Các mục thiếu bằng chứng theo dõi riêng. 19 NEED REVIEW, không thay đánh giá độc lập và không công nhận PASS.
- Kiểm tự động số 0 đầu, ngày bằng chữ, dạng cùng và khác tháng, gạch Unicode, hiện tại, ví dụ, cảnh báo, ngày trong dự thảo, đổi hạn thật, ngày ban hành, lặp tại cùng và khác dòng. Kiểm phẩy/chấm, hệ số ×100%, tỷ lệ sai, làm tròn một chữ số nửa lên, trung bình và tỷ lệ có trọng số, mẫu số 0, null, mâu thuẫn, tổng phụ đúng/sai. Mỗi cờ có mã, nguồn, phát hiện, vị trí, giải thích, độ chắc chắn. Dấu hiệu và vị trí theo văn bản dán, không phải bộ phân tích mọi dạng tiếng Việt.
- Mở file:// Windows bằng Chrome và Edge headless ở 390/1440. qa.cjs kiểm 81 đoạn prompt (71 cũ và 10 mới), hash tệp, clipboard, lỗi lưu, đóng mở, nhập và xuất, từ chối sửa hash, trùng ID, phản hồi trống, khóa SK04, hai lượt, dừng nhóm, CSV và HTML. Không có HTTP từ Lite. Mở ChatGPT được thay bằng kiểm URL trong thử giao diện, không điều khiển dịch vụ.

## Cấu trúc và tài liệu

- Chạy refine.py với generator và validator của nền, đối chiếu bản cũ, đóng gói ba ứng viên, kiểm 14 khối mỗi bản và manifest. Chạy verify.py của SK01, SK02, SK03, SK05. SK02 test_engine.py là script kiểm trực tiếp, không tính là unittest. Đã chạy ba chuẩn, 12 ca từ chối, biên số và trọng số. SK03 có 3 unittest truy vết. SK05 office_check.py kiểm bảng bằng chứng và tệp cũ.
- XML A2, PAGE trong header và 3 trang C.pdf đã được kiểm ngoài AI. Chi tiết ở [bảng 19 ca](TASK-WEB-013I-findings.md). Không chạy lại Excel thật, không kiểm hiệu lực văn bản mới, không dùng số liệu thử để nghiệm thu.
- WEB-013H verify.py và 7 unittest ngoại tuyến hoàn tất. Website chạy content:verify-sources, build, course, toolkit, library, multi-ai, beta trên localhost phục vụ out/404.html. Kiểm 29 nguồn, 82 tệp xuất, 13 tài nguyên SHA-256, 8 bài/40 bước, 30 ứng dụng, 29 biểu mẫu × 3, 252 lượt hiển thị, 166 liên kết, Premium 16 slide. SK04 ZIP/TXT 404. Không đưa Lite, ứng viên hoặc phản hồi vào website.
- Mọi kiểm thử AI trên ứng viên mới đều NOT RUN. Không gọi API tính phí. Không thay đổi 7/44, 5/36 hoặc FIX03.
