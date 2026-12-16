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
- **toc**
  - **entries**
      - **id**: P001
      - **receipt\_id**: D001
      - **heading**: Mở đầu
      - **start\_page**: 1
      - **end\_page**: 2
      - **declared\_page\_count**: 3
      - **evidence**
        - **quote**: D001 Mở đầu từ trang 1 đến trang 2\.
        - **ref**: S03\-D005
        - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - (rỗng)
      - **page\_verified**: False
      - **input\_ref**: /data/page\_index/0
      - **id**: P002
      - **receipt\_id**: D001
      - **heading**: Danh mục
      - **start\_page**: 2
      - **end\_page**: 3
      - **declared\_page\_count**: 3
      - **evidence**
        - **quote**: D001 Danh mục từ trang 2 đến trang 3\.
        - **ref**: S03\-D006
        - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - (rỗng)
      - **page\_verified**: False
      - **input\_ref**: /data/page\_index/1
      - **id**: P003
      - **receipt\_id**: D002
      - **heading**: Nội dung
      - **start\_page**: 1
      - **end\_page**: None
      - **declared\_page\_count**: 2
      - **evidence**
        - **quote**: D002 Nội dung từ trang 1; chưa rõ trang cuối\.
        - **ref**: S03\-D007
        - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - END\_UNKNOWN
      - **page\_verified**: False
      - **input\_ref**: /data/page\_index/2
      - **id**: P004
      - **receipt\_id**: D004
      - **heading**: Bảng tổng hợp
      - **start\_page**: 1
      - **end\_page**: 5
      - **declared\_page\_count**: 4
      - **evidence**
        - **quote**: D004 Bảng tổng hợp từ trang 1 đến trang 5\.
        - **ref**: S03\-D008
        - **source\_sha256**: 5d3936f12b5563641b7ed373009a31e10a12b85cdcace56d4bef58d5ce2bae89
      - **flags**
        - OUTSIDE\_DECLARED\_PAGE\_COUNT
      - **page\_verified**: False
      - **input\_ref**: /data/page\_index/3
  - **declared\_overlaps**
      - **a**: P001
      - **b**: P002
      - **receipt\_id**: D001
      - **declared\_overlap\_pages**: 1
      - **state**: RANGE\_OVERLAP\_REVIEW
  - **unindexed\_receipt\_ids**
    - D003
    - D005
    - D006
    - D007
  - **pages\_verified**: False

## Phiếu kiểm
- [ ] Đối chiếu danh mục với bản gốc và người phụ trách; dữ liệu hiện chỉ là khai báo.
- [ ] Kiểm byte/hash thực tế bằng công cụ được phép và rà từng thành phần, phiên bản, trang.
- [ ] Xác nhận riêng tình trạng nhận, kiểm, duyệt, quyền, thẩm quyền bàn giao; không suy đã đủ hồ sơ.
- [ ] Không xóa, đổi tên, di chuyển, đánh độ mật, tính thời hạn lưu, OCR, ký hoặc gửi tự động.
