# Hợp đồng AICV-SK06-1
Gate trước truy cập nội dung: permitted true, scope synthetic-only, suspected_sensitive false; CLI có thêm --confirm-synthetic. Đây là khai báo người vận hành, không phải máy dò nhạy cảm. JSON phải UTF-8, không key trùng, không NaN/Infinity, tối đa 512 KB input; source text 30.000 byte tổng, 10 nguồn, tối đa 200 đoạn/nguồn, 100 annotation, 40 mục lịch.
## Nguồn
source_packet là list {id, text, sha256}; id S01...; hash UTF-8 nguyên văn; tách dấu xuống dòng trắng, không bỏ mã khoảng trống. offset là Unicode code point (không phải byte), [start,end). Mỗi annotation M01... có kind statement/proposal/decision/action/unresolved; ref + source_sha256 + exact quote. speaker, owner, due_text, condition_text nếu khai báo phải là substring quote nguyên văn. Chỉ loại action có owner/hạn/điều kiện; cờ human_confirmed chỉ cho decision/action. handoff_approved chỉ cho action đã xác nhận. Dữ kiện chính xác về ngữ nghĩa vẫn phải được người chuyên môn kiểm; một substring không chứng minh vai trò. Participant labels là khai báo, không xác minh người dự.
## Thời lượng
time_window gồm date ISO YYYY-MM-DD, start/end HH:MM cùng ngày. Mỗi mục label và minutes nguyên dương. Không hỗ trợ qua ngày/múi giờ; EXACT, UNALLOCATED, OVERBOOKED (không tự gán timeline vượt cửa sổ), ORDER_ONLY. Không suy thay đổi hạn.
## Handoff
review_ready: chỉ action có cả hai cờ true, owner và due_text theo quote. Điều kiện nếu chưa tách riêng phải đọc quote đầy đủ, không coi thiếu condition_text là vô điều kiện. held: mã lý do; không tự hoàn thành. status REVIEW_READY_INPUT, dispatch false, human_review_required true. Không đánh đồng “người vận hành xác nhận dữ liệu” với ký/duyệt hợp lệ.
## Output
STOP/CLARIFY không trả nguồn; DRAFT_LIMITED/DRAFT_REVIEW có packet, annotations, view theo tác vụ, unclassified_refs, checklist, limitations. result.json là bản chuẩn giữ nguyên; draft.md escape HTML/Markdown; CSV phụ chỉ bảng bàn giao, thêm dấu nháy khi có nguy cơ công thức và giữ nguyên JSON.
## Candidate AI JSON
Chỉ packet_id, task, suggestions list: ref, source_sha256, quote, text. Checker so schema/packet/ref đã gửi theo tác vụ/exact quote; không đánh giá semantic, không đọc field phê duyệt, không sửa dữ liệu hoặc handoff. Không coi gợi ý có quote là nhận định đúng. Cấm include field approval. Trả STRUCTURE_OK_NEED_REVIEW hoặc NEED_REVIEW.
