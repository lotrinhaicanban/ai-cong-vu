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
- **version\_questions**
  - **groups**
      - **series\_id**: SERIES\-A
      - **versions**
          - **receipt\_id**: D001
          - **name**: A\.txt
          - **series\_id**: SERIES\-A
          - **label**: v1
          - **sha256**: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
          - **evidence**
            - **quote**: D001 thuộc SERIES\-A bản v1\.
            - **ref**: S03\-D001
            - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - (rỗng)
      - **preferred\_receipt**: None
      - **official\_version\_verified**: False
      - **question**: Bản nào được người có thẩm quyền xác nhận? Kiểm nguyên bản, ngày và lịch sử phiên bản\.
      - **series\_id**: SERIES\-C
      - **versions**
          - **receipt\_id**: D002
          - **name**: C\.txt
          - **series\_id**: SERIES\-C
          - **label**: v1
          - **sha256**: cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
          - **evidence**
            - **quote**: D002 thuộc SERIES\-C bản v1\.
            - **ref**: S03\-D002
            - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
          - **receipt\_id**: D003
          - **name**: C\.txt
          - **series\_id**: SERIES\-C
          - **label**: v1
          - **sha256**: ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
          - **evidence**
            - **quote**: D003 thuộc SERIES\-C bản v1\.
            - **ref**: S03\-D003
            - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - MULTIPLE\_DECLARED\_VERSIONS\_REVIEW
        - SAME\_LABEL\_DIFFERENT\_DECLARED\_HASH\_REVIEW
      - **preferred\_receipt**: None
      - **official\_version\_verified**: False
      - **question**: Bản nào được người có thẩm quyền xác nhận? Kiểm nguyên bản, ngày và lịch sử phiên bản\.
      - **series\_id**: SERIES\-D
      - **versions**
          - **receipt\_id**: D004
          - **name**: D\.txt
          - **series\_id**: SERIES\-D
          - **label**: v2
          - **sha256**: 0000000000000000000000000000000000000000000000000000000000000000
          - **evidence**
            - **quote**: D004 thuộc SERIES\-D bản v2\.
            - **ref**: S03\-D004
            - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - (rỗng)
      - **preferred\_receipt**: None
      - **official\_version\_verified**: False
      - **question**: Bản nào được người có thẩm quyền xác nhận? Kiểm nguyên bản, ngày và lịch sử phiên bản\.
  - **unlabelled\_receipt\_ids**
    - D005
    - D006
    - D007
  - **official\_version\_verified**: False

## Phiếu kiểm
- [ ] Đối chiếu danh mục với bản gốc và người phụ trách; dữ liệu hiện chỉ là khai báo.
- [ ] Kiểm byte/hash thực tế bằng công cụ được phép và rà từng thành phần, phiên bản, trang.
- [ ] Xác nhận riêng tình trạng nhận, kiểm, duyệt, quyền, thẩm quyền bàn giao; không suy đã đủ hồ sơ.
- [ ] Không xóa, đổi tên, di chuyển, đánh độ mật, tính thời hạn lưu, OCR, ký hoặc gửi tự động.
