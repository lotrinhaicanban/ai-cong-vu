# WEB-014A — Hybrid Architecture 2.0 (proposal)
0.1-design · không tích hợp website hoặc core.

## Luồng và trust boundary
```mermaid
flowchart TD
 A[Chọn tác vụ và nguồn giả lập] --> B{Quyền + phạm vi rõ?}
 B -->|Không| S[STOP · Không lặp dữ liệu]
 B -->|Có| C[Offline: index + schema + phép tính]
 C --> D{Thiếu thiết yếu?}
 D -->|Có| E[CLARIFY đúng mục thiếu]
 D -->|Không| F[Evidence Packet + prompt ngắn]
 F --> G[AI diễn giải hoặc dùng draft ngoại tuyến]
 G --> H[Offline: contract + quote/ref + đối chiếu]
 H --> I[Người duyệt]
 I --> J[Nháp đã kiểm · đợi xuất / phát hành riêng]
```
Ba thao tác chính: Nhập → Xử lý → Kiểm tra. Mỗi thao tác có trạng thái rõ, không ép đăng nhập API; khi Free giới hạn, lưu phiên cục bộ, dùng template, không vượt hạn mức. Giữ mã nguồn chính xác; không trộn gold. Tất cả chỉ giả lập; quyền của người dùng không tự chứng minh phân loại dữ liệu. Gate kiểm meta trước payload. Không gởi dữ liệu nghi nhạy cảm ra log hoặc AI; nếu nghi ngờ, dừng và báo đầu mối nội bộ.

## Đường dùng lại và cách ly
| Thành phần 013J | Đường dẫn / giới hạn | Thiết kế mới |
|---|---|---|
| Source Indexer | development/quality/hybrid/indexer.py gọi engine SK03 và verify GOLD claims | Giữ nguyên core; [prototype](../development/skill-expansion/shared/prototype.py) thử phép đánh mã độc lập; runtime không import oracle, không gọi gold. |
| SK02 compute | development/sk02-professional; chỉ fixture đã ghim | Sau duyệt, adapter đọc typed values, không tính lại từ tự do. |
| AICV-E1 & Inspector | development/quality/hybrid/inspector.py, packet.json; chỉ mẫu ghim | Giữ schema/phương pháp/giới hạn; không đưa OCR hoặc đọc Word bất kỳ vào A. |
| Output Contract Checker | development/quality/hybrid/contracts.js có giới hạn regex | Bổ sung kiểm exact quote/ref, schema, field diff; không suy semantic pass. |
| Free Test Lite | phát triển nội bộ; chế độ Free copy/paste, replay | Thiết kế adapter sau khi duyệt, không sửa bản hiện tại; phân biệt UI, native, mock. |
| Registry | version/hash/evidence | Namespace A riêng với DESIGN_DRAFT; bản cũ bất biến. |

## Source packet / evidence (giao diện dự kiến AICV-E2)
Gói chỉ chuyển dữ liệu được phép: schema_version; packet_id; task_id/skill_id/design_version; scope; permission_assertion; source_id + sha256 từ bytes gốc; segment_id; loại văn bản; offset char [start,end) và đơn vị; phần raw không đổi; missing/unread; provenance/tool version; limits; review state. TXT mô phỏng: separator hai dòng, giữ offset, không đổi ký tự hay tự gộp thiếu. PDF/Office chưa hỗ trợ prototype. ID nguồn bất biến trong packet; hash thay đổi → packet mới, không kế thừa kết quả. Không xem SHA là chữ ký hay quyền truy cập.
AI nhận chỉ phần cần dùng, đã gắn ID ('S01-D001'); trích dẫn phải giữ ID và quote thật. Task ID ('NV01') khác source_ref. Kiểm quote exact substring + source hash; không đủ để chứng minh câu diễn giải hợp lý. Mọi conflict, đoạn thiếu hay ý nghĩa chưa xác minh chuyển human review.
Prototype thực hiện trên list nguồn in-memory giả lập, 20 nguồn/100.000 byte tối đa, hash UTF-8. Gate dựa flag được cung cấp, không phải máy phát hiện dữ liệu nhạy cảm. Không parse đường dẫn hoặc file bất kỳ, không tự động phát hành.

## Hợp đồng đầu ra
Envelope thiết kế: case_id, skill_version, packet_id, state; draft, structured_fields, source_refs[] {ref, source_hash, quote}, conflicts[], unknowns[], limits[], review_checklist, reviewed_by/at (chỉ người được giao mới xác nhận). STOP không cần output nghiệp vụ và không echo. CLARIFY chỉ hỏi thiếu thiết yếu; DRAFT_LIMITED có nhãn giới hạn; DRAFT_REVIEW luôn chưa duyệt. Prototype dùng các trạng thái kỹ thuật STRUCTURE_OK/REVIEW, **không** phải PASS nghiệp vụ. Output từ AI không được ghi vào file tạm nếu nghi dữ liệu nhạy cảm. Render HTML escape; Office về sau ghi ô Text và quarantine công thức, giữ nguyên raw JSON.
 
## Thiết kế UX và dự phòng
Một form theo tác vụ, trường thiết yếu trước; gợi ý fixture một lần; preview tóm tắt phạm vi/nguồn; nút tạo prompt chỉ bật khi quyền được xác nhận. Không bắt tải tệp; ưu tiên đoạn đã pre-index; mục trợ giúp theo nhu cầu. Copy/paste thủ công một lượt nếu phù hợp, không lấy cookie/token hoặc tự động gửi vào UI; phép tính và đối chiếu chạy cục bộ. Trường thiếu không thiết yếu không tạo vòng hỏi thừa. Không cache dữ liệu thật, xóa phiên rõ ràng.
 
## Kiểm toán + thế hệ tiếp
Manifest ghi SHA-256 của gói Skill/fixture/contract, phiên bản và regression plan. Chỉ ký nhận kết quả thực tế do người chấm. Hệ thống không kết nối e-office, email, calendar, OCR, API hoặc external network; Office export WEB-015 phải kiểm từng trang/roundtrip. Đưa prototype vào namespace development/skill-expansion, không public. Các phụ thuộc SK03-D03/Inspector chưa kiểm chứng phải được gắn WAIT_REVIEW, chỉ dùng nguồn fixture độc lập đã định danh. SK04 loại hoàn toàn.
