# BÁO CÁO TỰ KIỂM TRA TRƯỚC KHI BÀN GIAO

Ngày kiểm tra: 20/12/2026. Cách kiểm tra: chạy toàn bộ phần mềm trong môi trường trình duyệt giả lập (jsdom) bằng kịch bản tự động, bấm thử mọi chức năng, và xuất ảnh bản đồ để xem bằng mắt. **Chưa thử trên Chrome/Edge thật và trên điện thoại thật** (máy dựng phần mềm không có trình duyệt) – thầy vui lòng mở thử theo mục cuối.

| # | Hạng mục (mục XI của yêu cầu) | Kết quả |
|---|---|---|
| 1 | Đủ 34 tỉnh, thành phố | ✅ 34 nút, 34 dòng số liệu, 34 hình ranh giới; không trùng mã, tên |
| 2 | Tất cả nút lựa chọn hoạt động | ✅ Bấm lần lượt 34 nút: nút đổi màu, bản đồ và bảng thông tin đổi đúng địa phương |
| 3 | Bản đồ hiển thị đúng địa phương | ✅ Vẽ thử 34 tỉnh × 3 chế độ = 102 bản đồ, không lỗi, không bản đồ trống. Hình Bắc Ninh trùng khớp ảnh mẫu thầy gửi |
| 4 | Ranh giới hành chính đúng sau sắp xếp | ✅ Ranh giới từ Bản đồ tham khảo ĐVHC (sapnhap.bando.com.vn) qua bộ dữ liệu cập nhật 20/9/2026; ranh giới tỉnh = hợp các xã nên khớp tuyệt đối. Diện tích đo trên hình đã tối giản lệch dưới 2% so với số liệu chính thức (trừ Đà Nẵng, Khánh Hòa do vùng rạn, đảo của Hoàng Sa, Trường Sa và Quảng Ninh do đường bờ nhiều đảo) |
| 5 | Thông tin tỉnh, thành trước sáp nhập chính xác | ✅ 23 địa phương hợp thành theo NQ 202/2025/QH15; 11 địa phương ghi "Không thực hiện sáp nhập cấp tỉnh"; 3.321/3.321 xã gắn đúng một tỉnh cũ thuộc danh sách hợp thành; đủ 63 tỉnh cũ |
| 6 | Diện tích, dân số, thứ hạng thống nhất | ✅ Một bộ số liệu đợt sắp xếp 2025 cho cả 34 địa phương; mật độ, thứ hạng, tỉ lệ tự tính. Lớn nhất: Lâm Đồng (24.233,07 km²); nhỏ nhất: Hưng Yên; đông dân nhất: TP. Hồ Chí Minh; ít dân nhất: Lai Châu. ⚠️ 11 địa phương không sắp xếp: số liệu chưa đối chiếu được văn bản gốc |
| 7 | Số xã, phường, đặc khu chính xác | ✅ 3.321 = 2.599 xã + 709 phường + 13 đặc khu; 34/34 địa phương khớp giữa số đếm và số khai báo; hai bộ dữ liệu độc lập trùng khớp; Bắc Ninh 45 phường, 54 xã khớp tin chính thức (NQ 388/NQ-UBTVQH16) |
| 8 | Tìm kiếm, so sánh, xếp hạng, luyện tập | ✅ Tìm có dấu / không dấu / tên tỉnh cũ; xếp hạng 7 tiêu chí; so sánh 2–4 địa phương cùng tỉ lệ; 6 dạng luyện tập × 10 câu chạy hết, chấm điểm đúng; danh sách xã tìm, lọc, tải CSV; chế độ giáo viên ẩn tên, ẩn thông tin; xuất SVG, PNG, in PDF |
| 9 | Giao diện máy tính và điện thoại | ⚠️ Bố cục co giãn theo màn hình (≤1100 px: bảng thông tin xuống dưới bản đồ; ≤640 px: 2 cột nút, thu gọn thanh chuyên mục). Chưa thử trên thiết bị thật |
| 10 | Nguồn dữ liệu kiểm chứng được | ✅ Mỗi nguồn có tên văn bản, đường dẫn, ngày; nhãn độ tin cậy trên từng số liệu; trang "Nguồn dữ liệu" hiện kết quả tự kiểm tra mỗi lần mở |

## Phần còn thiếu / cần thầy bổ sung
1. **Văn bản gốc cho diện tích, dân số của 11 địa phương không sắp xếp** (Hà Nội, Huế, Lai Châu, Điện Biên, Sơn La, Lạng Sơn, Quảng Ninh, Thanh Hóa, Nghệ An, Hà Tĩnh, Cao Bằng): hiện lấy từ bảng tổng hợp công bố cùng đợt sắp xếp; cần tờ trình/đề án của Chính phủ hoặc phụ lục để đối chiếu.
2. **Tọa độ trụ sở UBND cấp tỉnh**: chưa có nguồn xác thực nên chưa đánh dấu trên bản đồ (bảng thông tin ghi nơi đặt trung tâm theo NQ 60-NQ/TW).
3. **Bản đồ hành chính chính thức** (ảnh/tệp do Cục Đo đạc, Bản đồ và Thông tin địa lý phát hành) để đối chiếu ranh giới bằng mắt.
4. Diện tích, dân số cấp xã theo nghị quyết năm 2025; Đặc khu Hoàng Sa không có số liệu dân số.

## Thầy mở thử (khoảng 5 phút)
1. Mở `index.html` bằng Chrome hoặc Edge → bấm "Hà Nội", "Khánh Hòa" (có khung Quần đảo Trường Sa), "Lâm Đồng" chế độ 3.
2. Thử nút Tải ảnh PNG, In / Lưu PDF.
3. Vào "Nguồn dữ liệu": mục Kết quả tự kiểm tra phải toàn ✅.
4. Nếu có lỗi, chụp màn hình gửi em.
