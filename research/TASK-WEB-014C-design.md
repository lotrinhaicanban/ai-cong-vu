# WEB-014C — SK07 Professional v0.1 DRAFT
## Kiến trúc
GATE -> source index/hash/quote -> danh sách việc có xác nhận -> deadline/overlap/dependency/count offline -> 6 views -> JSON/MD/CSV -> review. AI tùy chọn chỉ diễn đạt, dùng view và refs phù hợp; kiểm schema/quote, không chấp nhận approval. Không gọi mạng. Không tạo lịch thực, không gửi.
## Nghiệp vụ
| View | Quy tắc |
|---|---|
| week-plan | Kỳ khai báo (theo hạn, bao gồm hai biên), việc thiếu hạn và ngoài kỳ tách riêng; không tạo slot, không phân bổ tự động |
| tracker | Trạng thái có chứng cứ người vận hành gắn nhãn; unknown riêng; chủ trì và phối hợp riêng; chờ duyệt riêng |
| deadline-check | Ngày ISO so as_of; giữ due_text và giờ gốc, không suy quá giờ trong ngày; không tự gia hạn |
| overlap | Cùng tài nguyên literal, cùng ngày, giao thực >0; nối tiếp không trùng |
| dependency | True cycle members, downstream, unknown refs, prerequisites chưa done; thứ tự topo tham khảo, không tự sửa |
| handoff-report | Tổng theo status, kỳ và tập task ID; chia held/outside/unknown_due; chưa chuyển SK02 |
## Adapter SK06 -> SK07
Tách review ngoài kết quả SK06: hash canonical meeting + action-handoff, pin bytes của engine SK06, người duyệt chọn M04 và khai báo due ISO + giờ giữ nguyên. Recompute output -> chọn trong review_ready khi review_confirmed true -> copy nguyên source id/raw/hash/ref, origin_id meeting + annotation, task_id riêng, giữ owner, condition_text, full quote, due_text; status unknown. M05 và mục không chọn WAIT_REVIEW. Sai hash, chưa duyệt, va chạm ID, sai ngày/giờ -> giữ hoặc CLARIFY, không import. Gate chung trước đọc; review là lời khai huấn luyện, không chứng minh thẩm quyền. Import không tự ký, không suy điều kiện đã đáp ứng; người dùng cần giữ cả review record. SK03 bất kể nhãn nguồn luôn chờ.
## Quyết định bổ sung
- Bổ sung source_packet bắt buộc để có truy vết; khi không có việc, danh sách rỗng hợp lệ chứ không suy không có việc thực tế.
- Scope thời gian của báo cáo là mốc hạn, không phải ngày phát sinh/hoàn thành. Chưa có nguồn ngày hoàn thành. Kỳ tùy chọn, thiếu kỳ -> toàn bộ đầu vào có xác nhận, DRAFT_LIMITED.
- Không diễn giải điều kiện, nhãn status hoặc quan hệ chủ trì bằng NLP. Substring và hash chỉ kỹ thuật; reviewer vẫn kiểm vai trò/ý nghĩa, kể cả điều kiện không tách riêng (đọc quote).
- Chỉ hỗ trợ ngày cùng ngày, không timezone, ngày tương đối, tự phát hiện nhạy cảm/trùng ngữ nghĩa/alias resource, auto capacity. Capacity ghi chú chưa kiểm. Office/real browser/native/chuyên môn để mốc sau.
