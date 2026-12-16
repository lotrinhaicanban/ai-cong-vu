# WEB-014E — SK09 Professional v0.1 DRAFT

Gate -> chỉ JSON metadata -> source index tùy chọn -> expected vs received theo exact name -> signals -> 6 views -> JSON/MD/CSV -> human review. Không mạng. Không mở bất kỳ tài liệu được liệt kê, không quét thư mục hoặc move/delete/rename, không OCR.
| View | Quy tắc |
|---|---|
| inventory | Bảo toàn tên gốc, ID mỗi hàng, hash/size/trang/nhóm khai báo hoặc unknown |
| compare | Đối chiếu exact name; thiếu theo tên dự kiến, thừa theo lượt nhận; hash match/mismatch/unknown/ambiguous chỉ metadata |
| versions | Nhóm series và label được khai báo, cùng nhãn khác hash cảnh báo; không chọn bản chính thức |
| toc | Trang đầu/cuối được cung cấp; cuối chưa có giữ null, ngoài page_count và giao khoảng chỉ cảnh báo |
| duplicate | Cùng tên, cùng hash khai báo, cùng tên khác hash, alias NFC/casefold; cảnh báo không xóa, không tự ghép |
| handover | Tách nhận khai báo, chưa kiểm, khai báo đã kiểm, đã duyệt luôn rỗng, không ký/gửi |

## Quyết định bổ sung
- Bảo toàn contract A: 4 trường bắt buộc; source_packet tùy chọn. Nếu thiếu chứng cứ ghi DECLARED_ONLY; nếu ghim thì dùng exact ref/quote/source_sha256, giữ JSON pointer. Không yêu cầu đọc tệp thật. Mã E/D tách nguồn và sinh theo thứ tự nếu không có. Expected có thể string hoặc metadata object; tên dự kiến phải duy nhất để số đếm rõ.
- Name basename chỉ để hiển thị; chặn path traversal, tuyệt đối, ADS/colon, Windows reserved names và control/bidi; không đổi tên. NFC/case chỉ dùng tín hiệu so sánh, không normalize dữ liệu.
- Hash syntax 64 hex, so case-insensitive nhưng giữ nguyên string; input_manifest_sha256 hash canonical JSON, source_sha256 hash text nguồn, output manifest hash sản phẩm, cả ba khác hash byte tài liệu. Không coi hash khai báo giống là byte thực giống. Không suy file tồn tại từ tên.
- DRAFT_REVIEW vẫn không được coi đủ điều kiện; reviewer_asserted là lời khai, chưa xác minh thẩm quyền. Luôn actual_file_integrity_verified=false, dossier_accepted=false, dispatch=false.
- Tái sử dụng Python stdlib và Source Tools SK08 nguyên byte, giảm lặp prompt bằng ref trỏ segment đã gửi. Mọi quyết định nghiệp vụ chờ người phụ trách; không tích hợp SK04/SK05 tự động. Office và native để mốc sau.
