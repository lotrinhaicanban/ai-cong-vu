# AICV-SK10-1
JSON UTF-8; envelope schema, scope=synthetic-only, permitted=true, suspected_sensitive=false, data. Xác nhận CLI trước khi mở input. data bắt buộc task_type, audience, confirmed_fields, purpose. sender và recipient luôn bắt buộc, audience=recipient nguyên văn. official_document=true dừng và chuyển SK01/SK05. Dữ liệu giả lập chỉ, không địa chỉ cá nhân; cổng khai báo không phải bộ dò PII.

| Task | Trường thiết yếu ngoài sender/recipient | Bổ sung |
|---|---|---|
| invite | date,time,room,topic | request_level |
| reschedule | old_time,new_time và date chung hoặc old_date/new_date | room chung hoặc old_room/new_room; request_level,approval |
| acknowledge | document,received (integer >=0),approval=not_reviewed | date |
| clarify | requested_fields (list text) | deadline_date,deadline_time,request_level |
| rewrite | original_text,request_level, field_evidence.original_text | không tự diễn đạt offline |
| faq | items (question,answer,evidence),source_status=draft/training_reference | không tự suy câu trả lời |

Ngày ISO YYYY-MM-DD, giờ HH:MM; không tự đổi múi giờ. old_schedule/new_schedule là alias {date,time,room} của trường cũ/mới, không ghi đè mâu thuẫn. request_level=inform/request/reminder; tone=neutral/polite/concise chỉ gửi AI, không giả vờ đổi giọng offline. missing_fields là danh sách trường hợp đồng chưa có; không thể khai vừa xác nhận vừa thiếu. Thiếu lịch/phòng bổ sung (phòng ở reschedule, hạn ở clarify) đánh dấu DRAFT_LIMITED. Cùng lịch và phòng cũ/mới không tạo thông báo đổi giả. Không có nguồn thì ghi DECLARED_ONLY. source_packet là danh sách {id,text,sha256}; field_evidence là map trường scalar -> {ref,source_sha256,quote}. FAQ từng answer bắt buộc evidence. Quote khớp đoạn và giá trị literal; chưa bảo đảm ngữ nghĩa. Source Tools từ SK09 không đổi.

Đầu ra JSON, MD, CSV: state STOP/CLARIFY/DRAFT_LIMITED/DRAFT_REVIEW; draft_message, protected_fields, changes, missing_fields, evidence, review_checklist. JSON giữ nguyên kiểu; CSV biểu diễn JSON canonical, bảo vệ công thức. MD chỉ để đọc. Không xuất bản nháp khi STOP/CLARIFY, không tự ghi đè thư mục.
Candidate JSON: packet_id,task,protected_fields,draft_message,evidence. So diff kiểu/giá trị và extra/missing; candidate không thay bản offline. STRUCTURE_OK_NEED_REVIEW không phải PASS nội dung: văn tự do có thể sai dù fields đúng.
