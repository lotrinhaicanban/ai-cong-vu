# DỰ THẢO — ĐÀO TẠO · SK09 v0.1

HS\-A | danh mục hồ sơ đào tạo giả lập

**Chỉ metadata khai báo; không xác minh file thực.**

- Chỉ so metadata và hash khai báo; chưa đọc hoặc đo byte tệp thực\.
- Tên nguyên bản chỉ dùng so khớp, không dùng làm đường dẫn\. Không OCR/scan, không xóa/đổi tên/copy/di chuyển\.
- Không xác nhận đủ điều kiện lưu trữ/pháp lý hay bàn giao; mọi cờ review là lời khai\.
- Có thiếu/thừa/trùng hoặc tên gần giống cần rà\.
- Có khai báo hash chưa khớp, thiếu hoặc tên chưa phân biệt\.
- Có việc nhận khai báo chưa kiểm\.
- Còn phiên bản cần đối chiếu\.
- Còn trang/mục lục chưa rõ; không suy trang cuối\.

## Kết quả
- **duplicate\_signals**
    - **kind**: NAME\_DIFF\_DECLARED\_HASH\_REVIEW
    - **receipt\_ids**
      - D002
      - D003
    - **names**
      - C\.txt
      - C\.txt
    - **declared\_hash**: None
    - **evidence**
        - **quote**: D002 nhận khai báo C\.txt; SHA cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc; trang 2; nhóm Danh mục\.
        - **ref**: S02\-D002
        - **source\_sha256**: b2d4b13e66f062596b8114266e2f85e2a94d05c5a7ae46b434766a326e443531
        - **quote**: D003 nhận khai báo C\.txt; SHA ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff; trang 2; nhóm Danh mục\.
        - **ref**: S02\-D003
        - **source\_sha256**: b2d4b13e66f062596b8114266e2f85e2a94d05c5a7ae46b434766a326e443531
    - **action**: REVIEW\_ONLY
    - **kind**: DUPLICATE\_DECLARED\_HASH\_REVIEW
    - **receipt\_ids**
      - D001
      - D006
    - **names**
      - A\.txt
      - X\.txt
    - **declared\_hash**: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
    - **evidence**
        - **quote**: D001 nhận khai báo A\.txt; SHA aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa; trang 3; nhóm Phiếu\.
        - **ref**: S02\-D001
        - **source\_sha256**: b2d4b13e66f062596b8114266e2f85e2a94d05c5a7ae46b434766a326e443531
        - **quote**: D006 nhận khai báo X\.txt; SHA aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa; trang 3; nhóm Phiếu\.
        - **ref**: S02\-D006
        - **source\_sha256**: b2d4b13e66f062596b8114266e2f85e2a94d05c5a7ae46b434766a326e443531
    - **action**: REVIEW\_ONLY
    - **kind**: CASE\_OR\_UNICODE\_ALIAS\_REVIEW
    - **receipt\_ids**
      - D001
      - D007
    - **names**
      - A\.txt
      - a\.txt
    - **declared\_hash**: None
    - **evidence**
        - **quote**: D001 nhận khai báo A\.txt; SHA aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa; trang 3; nhóm Phiếu\.
        - **ref**: S02\-D001
        - **source\_sha256**: b2d4b13e66f062596b8114266e2f85e2a94d05c5a7ae46b434766a326e443531
        - **quote**: D007 nhận khai báo a\.txt; SHA bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb; trang 1; nhóm Phiếu\.
        - **ref**: S02\-D007
        - **source\_sha256**: b2d4b13e66f062596b8114266e2f85e2a94d05c5a7ae46b434766a326e443531
    - **action**: REVIEW\_ONLY

## Phiếu kiểm
- [ ] Đối chiếu danh mục với bản gốc và người phụ trách; dữ liệu hiện chỉ là khai báo.
- [ ] Kiểm byte/hash thực tế bằng công cụ được phép và rà từng thành phần, phiên bản, trang.
- [ ] Xác nhận riêng tình trạng nhận, kiểm, duyệt, quyền, thẩm quyền bàn giao; không suy đã đủ hồ sơ.
- [ ] Không xóa, đổi tên, di chuyển, đánh độ mật, tính thời hạn lưu, OCR, ký hoặc gửi tự động.
