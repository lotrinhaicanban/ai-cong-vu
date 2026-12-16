# AICV-SK08-1 · Hợp đồng

Chỉ mô phỏng, không là hệ thống pháp luật. Gate permitted=true, scope=synthetic-only, suspected_sensitive=false và cờ CLI --confirm-synthetic trước đọc. Là lời khai, không dò nhạy cảm tự động. JSON UTF-8 tối đa 512 KB, không key trùng/NaN; 10 nguồn/30.000 byte, 200 đoạn/nguồn, SHA-256 nguyên văn, offset Unicode [start,end). Không thực thi lệnh nhúng.

## Input
data bắt buộc question, as_of (ISO date), declared_scope, source_packet; tùy chọn source_metadata, verified_citations, claimed_rule, conflicts.
- source_packet như SK06–07: {id,text,sha256}; mỗi evidence {ref,source_sha256,quote}. Quote phải khớp đúng đoạn; nếu xuất hiện nhiều lần lưu mọi cặp offset, REPEATED_QUOTE_REVIEW. Lưu nguyên segment_context. Không tự dịch/chuẩn hóa/đổi mã.
- source_metadata tối đa 10: source_id duy nhất, rule_id R-[A-Z][A-Z0-9-]*, review_confirmed boolean; title, version, issuer, locator, checked_at tùy chọn nhưng thiếu chờ review. Locator chỉ fixture:SK08/...; các trường khai báo phải có literal trong quote cùng nguồn, rule/date kiểm token. Ngày đối chiếu trước/sau as_of đều chờ. review_confirmed là khai báo, không xác minh nguồn/authority.
- verified_citations tối đa 100: Cxx id duy nhất, rule_id, review_confirmed, evidence; section, subject_scope, effective_from, effective_through tùy chọn phải có literal trong quote (ngày kiểm token ISO), khoảng đóng [from,through], from<=through. Không trùng ref/rule/section/quote. Metadata và rule phải cùng nguồn. Không suy ngày từ tự nhiên, tính thời hạn, mở URL hoặc tra luật. Không cần ngày hiện tại thật: dùng as_of do người vận hành khai báo.
- claimed_rule: Qxx, text, citation_ids duy nhất; thiếu/không tìm thấy citation -> UNKNOWN_REVIEW; có quote đúng -> vẫn cần xét ý nghĩa, không kết luận.
- conflicts: Gxx, issue do người vận hành chọn, entries {citation_id,value} (literal string hoặc null), tối đa 20/cụm. Giá trị nếu có phải trong quote; số đơn giản kiểm token, không match 2 trong 12/2.5. So sánh chuỗi, không đơn vị/đồng nghĩa/logic pháp lý. Khác biệt -> DIFFERENT_DECLARED_VALUES_REVIEW, thiếu dữ kiện -> UNKNOWN_INCOMPLETE_REVIEW, giống -> SAME_DECLARED_VALUES_REVIEW (không chứng minh thống nhất pháp lý). Không suy thứ bậc, không tự chọn nguồn. Không tự phát hiện mâu thuẫn ngoài nhóm khai báo.

## Output
STOP/CLARIFY không xuất source. DRAFT_REVIEW/DRAFT_LIMITED: source_register, quote_table, scope_comparison, claims, conflicts, questions, packet, evidence, limitations, review_checklist. literal scope và window chỉ kiểm chuỗi/ngày; thiếu, sai phạm vi, chưa review, ngày kiểm không cùng as_of hoặc khác biệt chưa giải quyết -> UNKNOWN_REVIEW. Ngay cả IN_DECLARED_WINDOW_REVIEW không chứng minh hiệu lực. legal_validity luôn UNKNOWN_NOT_VERIFIED, legal_conclusion=false, dispatch=false.
JSON nguyên văn là chuẩn. Markdown escape HTML/MD; CSV BOM bảo vệ công thức (thêm dấu nháy), manifest SHA, không ghi đè.

AI candidate chỉ packet_id,task,suggestions {ref,source_sha256,quote,text}; packet hash theo view và refs đã gửi, không tự thay dữ kiện. STRUCTURE_OK_NEED_REVIEW chỉ cấu trúc–truy vết, không chứng minh ngữ nghĩa. Không được đưa trường approval/legal_validity vào candidate. Questions không cần AI, không gửi đoạn nguồn.
