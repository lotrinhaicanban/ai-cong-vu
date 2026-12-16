# AICV-SK09-1 · Hợp đồng

Gate permitted=true, scope=synthetic-only, suspected_sensitive=false, CLI --confirm-synthetic trước đọc duy nhất JSON metadata. Là khai báo, không phát hiện nhạy cảm tự động. JSON UTF-8 512 KB, không key trùng/NaN. Metadata giả lập, không mở tài liệu được liệt kê. Tên chỉ hiển thị, không là đường dẫn.

## Input
data bắt buộc dossier_id (ID ASCII), scope mô tả, expected_manifest, received_manifest (list có thể rỗng). Tùy chọn source_packet, version_labels, page_index, declared_transfer_date ISO.
- expected_manifest tối đa 200: string tên hoặc {name,sha256?,evidence?}; tên duy nhất nguyên văn, mã E001... theo thứ tự. Nếu nhiều tài liệu cùng tên dự kiến phải người vận hành làm rõ, không gộp.
- received_manifest tối đa 200: {id?,name,sha256?,size_bytes?,page_count?,category?,note?,evidence?,review_confirmed?,review_evidence?}; mã Dxxx duy nhất, nếu thiếu sinh theo vị trí. Tên trùng được giữ thành hàng riêng. SHA-256 64 hex hoặc null, so không phân biệt case nhưng giữ chuỗi gốc; size_bytes integer không âm, page_count integer dương; nhóm/ghi chú khai báo. Không tự trích nội dung. review_confirmed boolean; true cần review_evidence chứa tên hoặc mã receipt; false không nhận review_evidence. Đây là lời khai, không xác minh ý nghĩa.
- Tên basename nguyên văn, chặn /, backslash, :, ký tự Windows cấm, control/bidi, reserved device, dấu chấm/khoảng trắng cuối và "."/".."; không tự sửa. Tên hoa/thường và NFC khác nhau vẫn là tên khác, chỉ cảnh báo alias, không tự ghép.
- source_packet tùy chọn như SK06–08: id/text/sha256 của nguồn metadata, 10 nguồn/30.000 byte, 200 đoạn/nguồn. Evidence {ref,source_sha256,quote} đúng đoạn, trường literal (số kiểm biên chữ số), không chứng minh ý nghĩa. Không có packet/evidence thì DECLARED_ONLY, DRAFT_LIMITED; có evidence nhưng thiếu packet -> CLARIFY. input_ref JSON pointer theo vị trí; input_manifest_sha256 là hash canonical JSON data, khác hash tệp.
- version_labels: receipt_id, series_id, label, evidence tùy chọn. Mỗi receipt chỉ một nhãn; nhóm do người vận hành khai báo. Cùng nhãn khác hash -> review; không sắp bản chính thức, không suy thứ tự version.
- page_index: receipt_id, heading, start_page, end_page hoặc null, evidence tùy chọn; integer dương, end>=start. Giữ thứ tự đầu vào, không suy trang cuối từ mục sau, cảnh báo ngoài page_count khai báo hoặc giao khoảng đóng, không chứng minh trang thực.

## Output
STOP/CLARIFY không xuất nguồn. DRAFT_REVIEW/DRAFT_LIMITED: inventory, expected, reconciliation, missing/unexpected, duplicate_signals, version_questions, toc, handover_draft, packet, limitations, review_checklist.
- Compare exact original name. matched_unique_names là số tên dự kiến được khai báo nhận ít nhất một lần, không phải số tệp đã kiểm. Missing tính theo tên dự kiến; unexpected tính theo hàng nhận. Multiple same name -> AMBIGUOUS_NAME_REVIEW; thiếu hash -> HASH_UNKNOWN_REVIEW; match/mismatch chỉ khai báo. Alias NFC/casefold chỉ cảnh báo.
- Duplicate cùng tên, cùng hash khai báo (không nhóm null), tên alias; cùng tên khác hash cảnh báo riêng. Có thể thuộc nhiều nhóm; không cộng số nhóm thành số tệp trùng.
- Bàn giao: received_declared_ids, unchecked_ids, reviewer_declared_ids, approved_ids luôn rỗng. Handover DRAFT_NOT_ACCEPTED; actual_file_integrity_verified=false, dossier_accepted=false, dispatch=false.
- JSON chuẩn giữ tên/hash gốc; MD escape; 2 CSV BOM với bảo vệ công thức, thêm nháy nếu nguy cơ; manifest SHA của sản phẩm output, không đo tệp được liệt kê. Không ghi đè thư mục.
AI: packet hash theo view + manifest, suggestions chỉ ref/source_sha256/quote/text; đúng cấu trúc không chứng minh nội dung; không chấp nhận field approval, manifest mutation. Nếu không có nguồn thì suggestions rỗng.
