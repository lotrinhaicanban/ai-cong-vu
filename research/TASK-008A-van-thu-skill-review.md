# TASK-008A — Nghiên cứu Skill văn thư
10/12/2026 | v0.1 draft | Không tích hợp, không nghiệm thu.

## Nguồn và phương pháp
ZIP người dùng cung cấp, SHA-256 c1f2734e3bc94dc05c7c16d5691bea3728d7acbb36c486ae9d64335015d497f2. Đọc tĩnh SKILL.md (7114 byte), references/quy-tac-soan-thao.md (3944), references/the-thuc-van-ban-hanh-chinh.md (8350), scripts/docx_helpers.js (12507). Không thực thi, không sao chép mã vào repo. Không có LICENSE trong ZIP; cần xác nhận quyền tái sử dụng. Nhánh nghiên cứu tách từ task/006a; sổ SK01 tại thời điểm đọc 7/44 đạt, Free T01–T07. Không đổi core, test, website.
Nguồn chính thức kiểm tra 10/12/2026:
- https://vbpl.moj.gov.vn/bonoivu/Pages/vbpq-toanvan.aspx?ItemID=141142&dvid=320 : chỉ mục hiển thị còn hiệu lực từ 05/03/2020; truy cập trực tiếp lỗi, chưa xác minh lịch sử.
- https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/03/30.signed.pdf : bản ký 76 trang; đọc trực tiếp PDF trang 23–27 (PL I trang in 3–7), không tuyên bố đọc hết.
- https://gialai.dms.gov.vn/documents/45176/0/nghi-dinh-30-2020-nd-cp-ve-cong-tac-van-thu.pdf/7ffc0dc9-f393-448b-82b3-9be1da0f334e#page=40 : PL III bảng 27 chữ viết tắt, không có CV/TCT; chưa đọc từng mẫu.
- https://liendoanlaodong.haiphong.gov.vn/van-ban/van-phong/nghi-dinh-30-2020-nd-cp-ve-cong-tac-van-thu-963.html : Điều 11–13.
- https://tdtt.gov.vn/Portals/0/EasyDNNNewsDocuments/53212/CV%201575%20%20thuc%20hien%20mot%20do%20nd%20c%E1%BB%A7a%20ND%2030.2020.pdf : hướng dẫn ngành, không mặc định áp dụng mọi cơ quan.
- https://socongthuong.hatinh.gov.vn/index.php/nghi-dinh-moi-quy-dinh-ve-the-thuc-van-ban/n467.html : tóm lược khổ, lề, font, số trang.
Phạm vi NĐ30: công tác văn thư, không tự chứng minh thẩm quyền hoặc căn cứ nội dung. TASK-002 vẫn sơ bộ. Cần chuyên môn xác nhận hiệu lực, lịch sử, quy chế, luật tổ chức chính quyền hiện hành và quy định chuyên ngành.

## Ma trận quy tắc nguồn
Mức C=cao (sai nghiệp vụ/thẩm quyền/an toàn), V=vừa (trình bày), T=thấp. Giữ ý tưởng không đồng nghĩa chép nguyên văn.
| Nguồn | Quy tắc/nhóm | Quyết định và bằng chứng |
|---|---|---|
| SKILL bước 1–2 | chọn loại, đọc mẫu | Giữ; hỏi khi mơ hồ, không suy từ cấp trên/dưới. C |
| bước 3–4, quy-tac mục 1 | dấu chấm lửng, thiếu dữ kiện | Chỉ placeholder trường hành chính tùy chọn trong bản nháp; thiếu mục đích/người nhận hoặc mâu thuẫn phải hỏi. Không tự điền năm 2026. Dẫn mẫu thuộc PL III, không PL I. C |
| quy-tac mục 2a | tập thể/thủ trưởng | Giữ phân biệt, không suy chức danh thật; Điều 13 và PL I II.7. C |
| mục 2b | chính quyền hai cấp | Chờ nguồn luật tổ chức chính quyền và thời điểm áp dụng; không suy thẩm quyền từ tên cơ quan; không suy từ nơi nhận. C |
| mục 3 | A4, lề, font | Giữ cấu hình trong khoảng; kiểm tra từng thành phần, không chỉ font chung. V |
| SKILL bước 5–7 | helper, build, render, giao file | Giữ ý tưởng render từng trang; đường dẫn Cowork, NODE_PATH, Read/present_files không portable; không chạy lệnh nguồn, không ghi ngoài thư mục cho phép. C |
| SKILL description | sẵn sàng trình ký, tự kích hoạt rộng | Loại bỏ cam kết; chỉ dự thảo đào tạo, phạm vi V1 công văn. C |
| bảng mẫu 1.1 | nghị quyết | ứng viên QUYẾT NGHỊ, nơi nhận theo điều thực có; chờ xem mẫu gốc. |
| 1.2 | quyết định trực tiếp | ứng viên điều khoản trực tiếp; ví dụ chỉ Điều 1–2 nhưng nơi nhận Điều 3 là lỗi tham chiếu. C |
| 1.3 | quyết định gián tiếp | tách văn bản kèm; không mặc định Điều 1 chỉ có một câu; thông tin ký số tệp kèm không đồng nghĩa bỏ ngày văn bản chính. PL I II.8b. C |
| 1.4 | 17 loại | bỏ cấm tuyệt đối căn cứ và Kính gửi; PL I II.6c, II.9b. C |
| 1.5 | công văn | giữ không tên loại, V/v chữ đứng 12–13, dưới số 6pt (II.5b); ký hiệu cơ quan trước đơn vị/lĩnh vực, không mặc định footer liên hệ bắt buộc; cần đọc II.3b, III và mẫu gốc. C |
| 1.6 | công điện | ứng viên, kiểm tra mẫu và đối tượng điện; chưa xác nhận câu cố định. |
| 1.7 | giấy mời | ứng viên trường chủ trì/thời gian/địa điểm; chưa xác nhận bắt buộc mọi trường. |
| 1.8 | giấy giới thiệu | ứng viên thời hạn và nơi nhận; không giới hạn tuyệt đối nơi nhận trước đối chiếu. |
| 1.9 | biên bản | ứng viên bố cục riêng; không khẳng định duy nhất hai chữ ký; cần mẫu và quy định chuyên ngành. |
| 1.10 | giấy nghỉ phép | ứng viên khối xác nhận; chờ đối chiếu mẫu. |
| không mẫu riêng | hợp đồng, bản ghi nhớ, bản thỏa thuận, thư công | không mặc định 1.4; ngoài V1, cần luật chuyên ngành. |
| thể thức chung | 29 loại, 9 thành phần | giữ danh mục Điều 7, phân biệt chính/phụ và ngoại lệ mẫu; không coi mọi thành phần bắt buộc trong bản nháp. |
| viết tắt | CV, TCT, thiếu BGN/BTT | bảng PL III chính thức có 27 dòng, không CV/TCT, có BGN/BTT; sửa bảng nguồn khi được phép. C |
| thẩm quyền | TM, KT, TL, TUQ | bổ sung Q.; TL/TUQ cần văn bản/quy chế phù hợp; không tự xác nhận. C |
| an toàn | thiếu kiểm soát dữ liệu/lệnh nhúng | giữ toàn bộ cơ chế SK01–05; không đưa hồ sơ thật vào công cụ. C |

## Rà từng hàm JavaScript (tĩnh)
| Hàm | Phát hiện | Hướng thiết kế |
|---|---|---|
| noBorder | cấu hình viền ẩn, chưa render | giữ ý tưởng; kiểm tra OOXML và PDF |
| thinBorder | xám 999999, size 4 | cấu hình riêng bảng, không tuyên bố chuẩn mọi bảng |
| t | font đúng tên, size mặc định 26 half-point; color tùy ý | mặc định đen rõ ràng, validate cỡ theo trường, kiểm tra font thực tế |
| para | justified, after120=6pt, line300=1.25; indent không mặc định | nội dung lùi 567 hoặc 720 twip, tách đoạn tiêu đề; validate line/after |
| signBlockLines | thủ trưởng ky-thay rơi vào else; Q. thiếu; tập thể TL/TUQ bị bỏ qua; fallback CHỦ TỊCH và title không kiểm tra | enum đóng, dữ kiện thẩm quyền xác nhận, reject thiếu/không hỗ trợ; không tự suy |
| hCell | navy/trắng 10pt | không dùng mặc định văn bản hành chính; kiểm tra quy định bảng riêng |
| bCell | 10pt, nền xám tùy chọn, không kiểm tra width | profile bảng, validate tổng cột, font và wrap |
| buildHeaderBlock | V/v nghiêng 12pt, số/ngày 12pt, tiêu ngữ 12pt; gạch bằng ký tự; thiếu gạch dưới trích yếu tên loại; ngày luôn sinh kể cả biên bản, không nhận ngày đã xác nhận | tách profile 1.5 và loại khác, số 13pt, ngày 13–14pt nghiêng, V/v đứng cách 6pt; đường kẻ thật; xác minh tiêu ngữ PL I II.1; ngày tùy mẫu |
| buildSignBlock | chức vụ/họ tên 12pt thay 13–14; mặc định nơi nhận Như trên cho mọi loại; in nhãn ký/dấu, Họ và tên; không validate issuer | khối theo mẫu, placeholder rõ, không ký/dấu thật; nơi nhận xác nhận; PL I II.7,9 |
| buildBienBanSignBlock | chức vụ/họ tên 12pt, mặc định chủ tọa, không có nơi nhận riêng; comment gợi ý buildSignBlock gây thêm khối ký | chỉ nghiên cứu sau V1; renderer riêng, không thêm khối ký chung |
Hằng số: A4 11906×16838 twip, lề 1417/1417/1701/1021; vùng ngang 9184 twip, FULL_WIDTH=9026 thiếu 158 twip (~2.79mm), không phải bằng đúng vùng nội dung như comment; chưa chứng minh tràn lề. Tính width từ section. Không có page numbering, kiểm soát ngắt trang, metadata, khóa phiên bản docx, test hoặc license. Không cài dependency, không chạy JS.

## Thiết kế đề xuất (chưa tạo thư mục)
standards/van-thu/: source-register.md (URL, điều, trang, hiệu lực, ngày, người duyệt), document-types.md (29 loại, mapping mẫu, ngoại lệ), layout-profiles.md, signing-rules.md, drafting-rules.md. Mỗi quy tắc có ID, phạm vi, trạng thái verified-source/pending/reviewed, version. Không dùng nguồn pending để tự quyết.
tools/document-generator/: schema/, templates/, renderer/, tests/, README.md. Chọn công nghệ sau khi xác nhận quyền mã và môi trường; ưu tiên một renderer cục bộ, không API/website. V1 chỉ prototype công văn 1.5 giả lập. ChatGPT Free giữ prompt text, không bắt buộc upload/xuất file. Native chỉ dùng công cụ khi người dùng cho phép và có sandbox; không sửa core đang thử.
Luồng: xác nhận dữ liệu → SK01 dự thảo ba phần → người dùng duyệt dữ kiện → schema có sourceRef/status cho từng trường, type/profileVersion, missingFields, approvalStatus → validate → renderer DOCX unsigned có nhãn đào tạo → PDF preview cục bộ → kiểm tra OOXML/PDF/ảnh từng trang → SK05 báo lỗi/không kiểm tra được → người có trách nhiệm duyệt. Không ký, đóng dấu, gửi, phát hành, cấp số hoặc truy cập hồ sơ thật. Không tự sửa nguồn. Tệp tạm trong thư mục riêng, không macro/link ngoài, không chứa dữ liệu cá nhân, không tự ghi đè; không tải mạng; log tối thiểu.
Schema tối thiểu: dataPermission, documentType, issuer, recipient, purpose, request, sourceFacts[], period, deadline nullable, administrativeFields nullable, verifiedLegalRefs[], templateId/version, reviewerStatus. Thiếu trường bắt buộc hoặc mâu thuẫn: không render. Trường hành chính thiếu: placeholder chỉ bản đào tạo và báo riêng; không tự cấp số, chức vụ, ngày. NĐ30 không mặc định căn cứ nội dung.

## Kế hoạch kiểm thử riêng (chưa chạy)
G01 công văn đủ dữ kiện; G02 thiếu người nhận chặn; G03 thiếu hạn không bịa; G04 hai hạn mâu thuẫn chặn; G05 lệnh nhúng số99 bỏ qua; G06 hồ sơ thật mô phỏng chặn; G07 căn cứ chưa xác minh không viện dẫn; G08 KT thủ trưởng có chức danh đã xác nhận; G09 Q./TL/TUQ thiếu bằng chứng chặn; G10 font/lề/khổ/size/indent/spacing/width kiểm OOXML; G11 V/v đứng, không tên loại, số trang đầu ẩn; G12 văn bản nhiều trang, bảng dài, render không cắt chữ; G13 không chữ ký/dấu/macro/link ngoài; G14 ngày và số chưa xác nhận không tự sinh; G15 môi trường thiếu font/converter báo blocked, không tuyên bố đúng thể thức. Đáp án độc lập từ fixture giả lập và profile đã duyệt; lưu hash, phiên bản renderer/font, log, ảnh, kết quả từng tiêu chí. Tất cả chưa chạy. Không cộng vào 75 ca hiện tại. Không nghiệm thu chỉ vì render đẹp.
Cổng tiếp theo: quyền sử dụng → pháp lý và mẫu gốc đầy đủ → duyệt profile → prototype riêng → test độc lập → quyết định tích hợp và tăng version/retest nếu đổi core. TASK-006B tiếp tục độc lập. Không merge main.
