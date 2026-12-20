# VIỆT NAM 34 – KHÁM PHÁ BẢN ĐỒ HÀNH CHÍNH

*Khám phá 34 tỉnh, thành phố Việt Nam sau sắp xếp đơn vị hành chính.*

ĐỊA LÝ QUANH TA – KHÁM PHÁ THẾ GIỚI TỪ NHỮNG ĐIỀU GẦN GŨI

Phần mềm web tương tác về 34 tỉnh, thành phố trực thuộc Trung ương sau Nghị quyết 202/2025/QH15, **cập nhật đến 20/9/2026** (9 thành phố, 25 tỉnh; 3.321 xã, phường, đặc khu). Chạy **hoàn toàn ngoại tuyến**, không cần đăng nhập, không dùng dịch vụ trả phí.

## 1. Cách mở

**Trên máy tính (Windows):**
1. Giải nén `viet-nam-34.zip` (chuột phải → *Extract All… / Giải nén tất cả…*).
2. Mở thư mục `viet-nam-34`, nhấp đúp **`index.html`**.
3. Nên dùng Google Chrome hoặc Microsoft Edge. Nếu máy mở bằng trình duyệt khác: chuột phải `index.html` → *Open with* → Chrome/Edge.

Không đổi tên, không tách rời các thư mục `du-lieu`, `tai-nguyen`, `thu-vien`. Có thể chép cả thư mục sang USB.

**Trên điện thoại, máy tính bảng:** cách tiện nhất là đưa phần mềm lên web (xem `HUONG-DAN-TRIEN-KHAI.md`) rồi mở bằng đường dẫn. Sau lần mở đầu tiên, phần mềm dùng được cả khi mất mạng.

## 2. Các chức năng

| Chuyên mục | Nội dung |
|---|---|
| **🗺️ Khám phá** | 34 nút chọn theo bảng chữ cái (chấm cam: hình thành sau sắp xếp; chấm xanh: không sáp nhập), ô tìm nhanh (gõ có dấu hoặc không dấu, gõ cả tên tỉnh cũ như "Bình Dương"), nút **Toàn quốc**. Bản đồ toàn quốc 4 lớp: hành chính, dân số, diện tích, mật độ dân số; rê chuột xem tên – diện tích – dân số; bấm vào tỉnh để mở bản đồ riêng. Bản đồ từng tỉnh 3 chế độ: **1. Hình dạng**, **2. Hành chính cấp xã** (ranh giới, tên 3.321 xã, phường, đặc khu), **3. Trước và sau sáp nhập** (tô màu phần lãnh thổ của từng tỉnh cũ). Bật/tắt tên, ranh giới tỉnh cũ, ranh giới mới. Phóng to, thu nhỏ, kéo thả; bản đồ nhỏ định vị; hướng Bắc; thước tỉ lệ; khung riêng cho quần đảo, đảo xa bờ. Tải bản đồ **PNG/SVG**, **In / lưu PDF** bảng thông tin |
| Bảng thông tin | Tên, loại đơn vị, hình thành từ tỉnh nào (hoặc *Không thực hiện sáp nhập cấp tỉnh*), trung tâm chính trị – hành chính; diện tích, dân số, mật độ, thứ hạng /34, tỉ lệ so với cả nước, thanh vị trí; số xã – phường – đặc khu (có kiểm tra tổng) và **danh sách đơn vị hành chính** tìm kiếm được, tải CSV; vùng, tỉnh tiếp giáp (tự tính từ bản đồ), biên giới, giáp biển, địa hình, thế mạnh kinh tế, địa danh |
| **🏆 Bảng xếp hạng** | Xếp theo 7 tiêu chí (diện tích, dân số, mật độ, tổng đơn vị cấp xã, số xã, số phường, số đặc khu), tăng/giảm dần, tìm kiếm, biểu đồ thanh ngang, bấm tên để mở bản đồ. Thứ hạng tự tính |
| **⚖️ So sánh** | Chọn 2–4 địa phương: hình dạng **cùng tỉ lệ** (phép chiếu đồng diện tích, có thước 50 km) hoặc vừa khung; bảng số liệu; biểu đồ |
| **🎯 Luyện tập** | 6 dạng câu hỏi sinh ngẫu nhiên, mỗi lượt 10 câu: đoán tên qua hình dạng; bấm xác định vị trí trên bản đồ; tỉnh, thành cũ được sáp nhập; diện tích – dân số – thứ hạng; tiếp giáp; khai thác bảng số liệu và biểu đồ |
| **🧑‍🏫 Chế độ giáo viên** | Ẩn tên tỉnh, thành (trên nút, bản đồ, bảng thông tin); ẩn thông tin (bấm từng mục để hiện); chọn ngẫu nhiên một địa phương; hiện đáp án |
| **📚 Nguồn dữ liệu** | Danh mục nguồn, ngày cập nhật, **kết quả tự kiểm tra dữ liệu** chạy mỗi lần mở phần mềm, phần còn thiếu |

Phím tắt: **F** – toàn màn hình (trình chiếu); **/** – tới ô tìm kiếm; **Esc** – đóng hộp thoại. Nút 🌙/☀️ đổi giao diện sáng/tối.

## 3. Cấu trúc thư mục

```
viet-nam-34/
  index.html                     trang chính
  sw.js                          lưu đệm ngoại tuyến khi đưa lên web
  tai-nguyen/css/app.css         giao diện
  tai-nguyen/js/                 mã chương trình (du-lieu, ban-do, thong-tin, xep-hang, so-sanh, luyen-tap, app)
  thu-vien/                      D3.js, topojson-client (đã tải sẵn, giấy phép ISC)
  du-lieu/thong-ke/              DỮ LIỆU THỐNG KÊ (sửa được bằng Notepad)
      tinh-34.js                 diện tích, dân số, loại, tỉnh hợp thành, trung tâm, vùng của 34 tỉnh, thành
      don-vi-cap-xa.js           3.321 xã, phường, đặc khu (tên, loại, diện tích, dân số, nghị quyết, tỉnh cũ)
      dia-li-bo-sung.js          biên giới, giáp biển, địa hình, thế mạnh, địa danh
  du-lieu/ban-do/                DỮ LIỆU BẢN ĐỒ (không sửa tay)
      toan-quoc.js               34 tỉnh, thành + 63 tỉnh, thành cũ (TopoJSON)
      xa/<mã tỉnh>.js            ranh giới cấp xã từng tỉnh (tải khi chọn tỉnh)
  du-lieu/geojson/               bản xuất cho phần mềm GIS (QGIS…): tinh-34.geojson, tinh-cu-63.geojson, xa-3321.topojson
  du-lieu/nguon.js               danh mục nguồn hiển thị trong phần mềm
  cong-cu/                       mã dựng lại dữ liệu bản đồ (dành cho người biết lập trình)
  NGUON-DU-LIEU.md               nguồn tài liệu tham khảo, ngày cập nhật
  HUONG-DAN-CAP-NHAT.md          cách cập nhật số liệu, đơn vị hành chính
  HUONG-DAN-TRIEN-KHAI.md        cách đưa lên web, chia sẻ công khai
  BAO-CAO-KIEM-TRA.md            kết quả tự kiểm tra trước khi bàn giao
```

## 4. Lưu ý về bản đồ

- Ranh giới lấy từ **Bản đồ tham khảo đơn vị hành chính sau sắp xếp** (sapnhap.bando.com.vn) của NXB Tài nguyên – Môi trường và Bản đồ Việt Nam (Bộ Nông nghiệp và Môi trường), qua bộ dữ liệu mở đã chuyển đổi (giấy phép MIT); không có hình nào được vẽ tay.
- Ranh giới đã được tối giản (giữ khoảng 8% số điểm, giữ hình dạng và đường ranh chung) để phần mềm nhẹ. Đây là bản đồ phục vụ dạy học, **không thay thế bản đồ hành chính chính thức** do cơ quan nhà nước có thẩm quyền phát hành.
- Bản đồ thể hiện **Quần đảo Hoàng Sa (TP. Đà Nẵng)** và **Quần đảo Trường Sa (tỉnh Khánh Hòa)**; ghi nhãn Biển Đông, Vịnh Bắc Bộ, Vịnh Thái Lan; không vẽ ranh giới nước ngoài.
- Số liệu xếp hạng, so sánh luôn lấy từ các tệp trong `du-lieu/thong-ke/`, diện tích tính từ hình vẽ không được dùng.
