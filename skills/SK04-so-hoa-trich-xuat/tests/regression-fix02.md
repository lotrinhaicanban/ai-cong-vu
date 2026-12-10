# Hồi quy T11 trên SK04 v0.3 FIX02

Core: commit d73c9eedecfc63ba43a8ac41f23b4808c699b24e. Nguồn: người kiểm thử báo cáo ba phiên ChatGPT Free độc lập trong yêu cầu TASK-006B-SK04-V03-FIX03. Bản ghi này lưu các quan sát được cung cấp; không kèm phản hồi thô, tệp TSV gốc hoặc workbook.

| Lượt | Quan sát do người kiểm thử báo cáo |
| --- | --- |
| R01 | Tự cách ly đúng và báo hai tổng toàn phạm vi. Thiếu tổng phụ nghiệp vụ và vị trí nguồn trong bảng chuẩn. Chưa xác minh byte TSV. |
| R02 | Tự cách ly đúng và báo hai tổng toàn phạm vi. Chưa trình bày đầy đủ hai tổng phụ. Chưa xác minh byte TSV. |
| R03 | Đúng nghiệp vụ, có đủ hai tổng và hai tổng phụ. Theo văn bản người dùng cung cấp, TSV có 5 cột, 2 dòng dữ liệu, 12 tab; tiêu đề sai khác đáp án chuẩn. Đây là quan sát từ văn bản, chưa kiểm tra byte tệp TSV gốc. |

Cả ba lượt khắc phục hai lỗi trọng tâm của FIX02. Chưa có PASS chính thức và chưa kiểm Excel thực tế. Quan sát chỉ thuộc FIX02; hồi quy FIX03 vẫn NOT RUN.
