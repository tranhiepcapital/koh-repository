# Koh Repository — Thư viện Kỹ năng Trợ lý AI mở

Ứng dụng web tĩnh tiếng Việt tra cứu, ghép quy trình và kiểm tra an toàn kỹ năng trợ lý AI (`SKILL.md`), chạy hoàn toàn trên trình duyệt mà không cần máy chủ phụ trợ.

## Tính năng chính
- **Khám phá (381 kỹ năng):** Tìm kiếm tiếng Việt không dấu (chuẩn hóa `Đ/đ → d`), lọc theo 8 danh mục, 7 công cụ trợ lý AI, sắp xếp và xem dạng lưới/danh sách.
- **Tìm theo việc:** Phân tích mô tả công việc bằng tiếng Việt ngay trên trình duyệt để gợi ý kỹ năng theo từng giai đoạn và bộ quy trình tương ứng.
- **Bộ quy trình (10 bộ × 5 bước):** Lộ trình từng bước kèm thẻ kỹ năng và câu lệnh mẫu sao chép nhanh.
- **Góc thực hành (`demo.html`):** 6 bài tập tương tác độc lập (*Bếp Trà*, *Gói thành viên*, *Sổ bán hàng*, *Lớp làm gốm*, *Bảng chi phí*, *Sổ công việc*) có kiểm chứng kết quả trực tiếp.
- **Hướng dẫn (6 bước):** Lộ trình thực hành đầu tiên cho người mới.
- **Kiểm tra an toàn & trùng lặp:** Phân tích tĩnh tệp `SKILL.md` (dán trực tiếp hoặc nhập đường dẫn GitHub), chấm điểm 0–100, nhận diện quyền hạn, cảnh báo rủi ro theo dòng và đối chiếu trùng lặp với 381 kỹ năng.
- **Xu hướng, Kho nguồn & Đã lưu cục bộ:** Lưu bộ sưu tập bằng bộ nhớ trình duyệt (`localStorage`), hỗ trợ xuất/nhập tệp JSON không cần đăng nhập.

## Cách chạy cục bộ
Mở trực tiếp tệp `index.html` bằng trình duyệt hoặc chạy máy chủ tĩnh:

```bash
python3 -m http.server 8080
```
