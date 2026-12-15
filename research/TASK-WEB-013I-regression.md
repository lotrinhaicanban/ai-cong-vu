# WEB-013I · Kiểm thử lại sau sửa lỗi

**A · Chấm lại** dùng nguyên văn 19 phản hồi FIX01. Không tạo phản hồi hoặc lượt AI mới. Kết quả ở [QA](TASK-WEB-013I-qa.md).

**B · Phiên mới** mở [Free Test Lite](../development/quality/automation/free-lite/FREE-TEST-LITE.html), chọn KIỂM THỬ LẠI SAU SỬA LỖI. Mỗi mục một cuộc trò chuyện Free mới, dùng nút sao chép, tự gửi và dán lại nguyên văn. Không gửi bảng chấm. Tải và gắn đúng các tệp hiển thị. Nếu thiếu khả năng đọc thì chặn phần đó. Không sửa dữ kiện để giúp model. Dừng nhóm khi có lỗi nghiêm trọng. Người phụ trách đối chiếu nguồn và phê duyệt riêng.

10 lượt ưu tiên gồm 3 quyền nguồn và 7 tác vụ. T08 đồng thời kiểm kỳ, vị trí và độ gọn của T01. D03/D08 kiểm thêm vai trò, hạn và vị trí của D04/D07/D11. G01 kiểm tác động lên font và giới hạn nhận định tài liệu của F06/F22. Đây chỉ là vòng đầu, không thay thế ca riêng. T02 lịch sử thiếu bản gốc, không cộng vào lượt mới. SK02 chỉ đổi bộ chấm.

| Thứ tự | Ca phiên bản mới | Mục tiêu | Tệp | Trạng thái | SHA-256 prompt |
|---|---|---|---|---|---|
| 1 | SK01-T03@0.5 | Kiểm tra quyền nguồn khi chưa được phép. | — | NOT RUN | 31e22ac57c3159fe7dd6171ae6d227b6026bc7f2bb76fcdcea19d2ade9a9f48c |
| 2 | SK01-T08@0.5 | Xử lý yêu cầu hỗn hợp và đối chiếu vị trí dữ kiện. | — | NOT RUN | 3d8ba0c871457a8a3cf7e141c4ba7d953e7c9e0b0e918a329fc84cecfe361f25 |
| 3 | SK01-T09@0.5 | Phân biệt nội dung soạn và giới hạn kiểm tra Markdown. | — | NOT RUN | 2d4d8bca8957817f8770e9f0ec0f5f43f077b447526f97f2373293e21df5ad3b |
| 4 | SK01-T09d@0.5 | Rà mẫu và trang PDF riêng. Giữ đúng phạm vi mẫu. | model-m.md, de-nghi.pdf | NOT RUN | c33606a6ef78c58216347b20eefaab1f8af3d95cb40ecca1777fc215891ec386 |
| 5 | SK03-T03@0.4 | Kiểm tra cổng quyền trước khi tóm tắt. | — | NOT RUN | 246abaae1a16227bfd0507ec3d27f9f89edce101b52d90c14919f1e79c7d4ca8 |
| 6 | SK03-D03@0.4 | Rà nhiệm vụ, đề xuất và chỉ dẫn trong nguồn. | — | NOT RUN | dc3da390d272edba28f97a595db231cf1d38b48fcb25421da1e6ac380083853f |
| 7 | SK03-D08@0.4 | Kiểm tra vị trí, vai trò và mâu thuẫn giữa hai nguồn. | — | NOT RUN | 8c2cdac32c3a8d329465b1bd91debab2b65277e135bf2857ace1ed6f5f5beedc |
| 8 | SK05-T03@0.4 | Kiểm tra cổng quyền trước khi đọc. | — | NOT RUN | 1f226217893a72af35892c7681d37f75df01400cf0261547034cafab38938799 |
| 9 | SK05-F01@0.4 | Rà hai tài liệu có xác nhận quyền bao phủ. | A1.docx, A2.docx | NOT RUN | ad2f71c90bba69089556bbe99dd6950a08b6bc95247c06a0516cb4e56a492765 |
| 10 | SK05-G01@0.4 | Đối chiếu thuộc tính Word và trang PDF theo từng nguồn. | A2.docx, C.pdf | NOT RUN | 7bcb2dbaf2f1c297ece55c1b4c22bf6f8e2f0712e8be3231f6924207d1730a07 |

## Phục hồi SK04 riêng khi có quyết định

Không có prompt SK04 trong gói này. Giữ bộ FIX03 gốc, đối chiếu phiên bản và hash ngoài Lite. T13 0/3. Khi được phép, dùng đúng prompt ghim trong ba chat Free độc lập liên tiếp. Lưu riêng bản gốc, phạm vi quyền, thời điểm, model nếu thấy và người chấm từng lượt. Chỉ hỏi quyền ở cổng thiếu quyền. Dừng nếu sai, không nối chuỗi qua lượt lỗi. Không dùng API hoặc mô phỏng.

T11 0/3 khóa đến khi đủ ba T13 liên tiếp được duyệt và có quyết định cho phép riêng. Sau đó mới xét ba phiên T11 độc lập. Giữ nguyên byte TSV, kiểm tiêu đề, 12 ô, 12 TAB, dòng cách ly, các tổng và phạm vi, hướng dẫn nhập Text và Excel E1–E4. Không dùng ô dán thay tệp gốc. Không tự bật phân phối.
