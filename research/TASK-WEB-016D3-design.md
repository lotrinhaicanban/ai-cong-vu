# WEB-016D3 — Online Skill Bridge: nguồn và danh mục hồ sơ (DRAFT)
19/12/2026 (+07). Base PR #52, HEAD `b96de9ea6afcf6d9f5aa7a3f08e18e5d62f62250`. Chủ dự án duyệt 4 tác vụ, không phát hành/merge/deploy. Chỉ synthetic fixture ghim, không tải hồ sơ, không API, không cài app cho học viên.

## Phạm vi
| Tác vụ | Trường chỉnh | Đầu ra mô phỏng |
|---|---|---|
| SK08 source-list | data/as_of (ngày ISO) | 3 nguồn, thông tin nguồn, phiên bản, cơ quan, locator fixture và metadata cần kiểm |
| SK08 scope-check | data/as_of | 5 trích dẫn; khớp/khác/chưa rõ theo chữ khai báo, không kết luận áp dụng |
| SK08 claim-check | data/as_of | 4 nhận định, 5 trích dẫn, vị trí Unicode, nhóm khác biệt, câu hỏi; không xác nhận ý nghĩa hoặc luật |
| SK09 inventory | data/declared_transfer_date | 5 mục dự kiến, 7 dòng nhận khai báo, 0 file mở/0 đã duyệt; không suy đủ hoặc chấp nhận |

Giữ registry và Python engine WEB-015B làm chuẩn, không sửa fixture gốc, không import expected answers. TypeScript tính core bằng nguồn ghim, verify SHA-256 mẫu, source/quote/hash, khoảng ký tự theo Unicode code point và lý do review theo ngày; chỉ port hợp đồng fixture cụ thể (không nhận dữ liệu tùy ý, không tổng quát hóa thành hệ thống luật/kiểm chứng web). Dữ liệu nguồn có chỉ dẫn mô phỏng là untrusted data, chỉ hiển thị, không thực thi. Mọi cờ official_source_verified, legal_conclusion, law_verified, claim_verified, legal_conflict_verified, dispatch đều false; applicability/legal_validity UNKNOWN_NOT_VERIFIED. Nhãn kiểm là khai báo. Khoảng ngày literal không phải hiệu lực; không tự chọn ưu tiên. SK09 inventory tái dùng core D2, view chỉ danh mục, giữ metadata và hash chưa kiểm byte.

## UI
Thêm lộ trình học nghiên cứu source-list → scope-check → claim-check → inventory. Là chuỗi hướng dẫn độc lập, không phải recipe production: source-dossier 016B kết nối source-list → inventory trong WEB-016E; hôm nay chưa truyền dữ liệu. Bảo toàn recipe source (SK08 claim-check → SK03 summary → SK10 clarify) ở trạng thái BLOCKED_SK03_DEBT, không trình bày nó như workflow chạy. UD24 claim-check và UD25 scope-check là link chủ đề tương ứng (không phải mẫu giống hệt); source-list và inventory truy cập qua danh mục/lộ trình. B08 liên quan, giữ link clarify. UI có bảng/card nguồn, dấu hiệu thiếu/khác biệt, chi tiết nguồn mở theo nhu cầu. Không upload/log dữ liệu thực hoặc lưu phiên máy chủ; default build phải bỏ pilot và không link pilot.

## Trạng thái
12/30 candidate browser pilot (tính theo route đã có code), 18 chưa nối, 6 legacy alias chặn, SK04 riêng. Chỉ technical QA sau đối chiếu thực; nghiệp vụ/UAT/pháp lý/Office/native và phát hành NOT RUN/NOT_GRANTED. Giữ 39 NEED REVIEW, D03/G01, 7/44, 5/36, SK04 T13 0/3, T11 khóa. 
