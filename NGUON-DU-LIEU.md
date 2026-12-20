# NGUỒN DỮ LIỆU VÀ TÀI LIỆU THAM KHẢO

Ngày thu thập, đối chiếu: **20/12/2026**. Đơn vị hành chính cập nhật đến **Nghị quyết 388/NQ-UBTVQH16 (hiệu lực 20/9/2026)**.

## 1. Văn bản pháp lý

| Văn bản | Dùng cho |
|---|---|
| Nghị quyết 202/2025/QH15 ngày 12/6/2025 của Quốc hội về sắp xếp ĐVHC cấp tỉnh – https://vanban.chinhphu.vn/?docid=213930&pageid=27160 | 34 tỉnh, thành; tỉnh hợp thành; diện tích, quy mô dân số của 23 địa phương hình thành sau sắp xếp (Điều 1, khoản 1–23); 11 địa phương không sắp xếp (khoản 24) |
| Quyết định 19/2025/QĐ-TTg ngày 30/6/2025 (danh mục, mã ĐVHC) – https://vanban.chinhphu.vn/?docid=214409&pageid=27160 | Mã tỉnh, mã xã |
| Nghị quyết 1654/NQ-UBTVQH15 đến 1687/NQ-UBTVQH15 (6/2025) về sắp xếp ĐVHC cấp xã của 34 tỉnh, thành | Danh sách, loại, diện tích, dân số từng xã, phường, đặc khu |
| Nghị quyết 30/2026/QH16 và 237/NQ-UBTVQH16 (hiệu lực 30/4/2026) | Thành lập thành phố Đồng Nai; thành lập phường thuộc Đồng Nai (33 phường, 62 xã) |
| Nghị quyết 36/2026/QH16 (hiệu lực 01/9/2026) | Thành lập thành phố Quảng Ninh |
| Nghị quyết 39/2026/QH16 và 388/NQ-UBTVQH16 (hiệu lực 20/9/2026) | Thành lập thành phố Bắc Ninh; 12 phường mới (45 phường, 54 xã) |
| Nghị quyết 60-NQ/TW ngày 12/4/2025 (Hội nghị Trung ương 11 khóa XIII) | Nơi đặt trung tâm chính trị – hành chính |
| Nghị quyết 306/NQ-CP (2025) điều chỉnh Quy hoạch tổng thể quốc gia 2021–2030 | 6 vùng kinh tế – xã hội |

Đối chiếu tin chính thức: Báo Quốc tế "Từ hôm nay (20/9), Việt Nam có 9 thành phố trực thuộc Trung ương" (https://baoquocte.vn/tu-hom-nay-20-9-viet-nam-co-9-thanh-pho-truc-thuoc-trung-uong-446221.html); VietnamPlus "Bắc Ninh hoàn thiện mô hình 99 đơn vị hành chính cấp xã" (17/8/2026); Thanh Niên "Tên gọi và trung tâm hành chính 34 tỉnh, thành phố sau sáp nhập" (13/4/2025).

## 2. Dữ liệu bản đồ (GIS)

| Nguồn | Giấy phép | Dùng cho |
|---|---|---|
| Bản đồ tham khảo ĐVHC sau sắp xếp – sapnhap.bando.com.vn, NXB Tài nguyên – Môi trường và Bản đồ Việt Nam (Bộ NN&MT) | Nguồn gốc | Ranh giới 34 tỉnh và 3.321 xã, phường, đặc khu; gồm Hoàng Sa, Trường Sa |
| *vietnamese-provinces-database* (Thang Le Quoc), bản v5.2.0, tạo 20/9/2026 – https://github.com/thanglequoc/vietnamese-provinces-database | MIT | Tệp GeoJSON đã chuyển đổi từ nguồn trên (thư mục `json/geojson`), danh mục ĐVHC |
| *Free-GIS-Data* (Nguyễn Duy Liêm) – lớp 63 tỉnh trước 2025 – https://github.com/nguyenduy1133/Free-GIS-Data | Ghi nguồn | Chỉ để đối chiếu: xác định tỉnh cũ cho 17 xã ven biển, hải đảo mà bảng chuyển đổi không có hoặc ghi nhầm |

Xử lý: gộp 3.321 ranh giới xã → tối giản bằng mapshaper (giữ 8% số điểm, giữ hình dạng, giữ đường ranh chung, làm sạch khe hở dưới 150 m) → hợp xã theo tỉnh để có ranh giới 34 tỉnh và 63 tỉnh cũ. Ranh giới tỉnh và ranh giới xã vì vậy khớp nhau tuyệt đối. Các bước nằm trong thư mục `cong-cu/`.

Tỉnh cũ của mỗi xã mới: lấy theo bảng chuyển đổi xã cũ → mới (tỉnh cũ chiếm đa số), đối chiếu với vị trí trên bản đồ 63 tỉnh cũ; 1 trường hợp bảng chuyển đổi nhầm do trùng tên được sửa theo vị trí (xã Tân Thành, tỉnh Tây Ninh: thuộc Tây Ninh cũ); 6 đặc khu không có trong bảng (Bạch Long Vĩ, Cồn Cỏ, Hoàng Sa, Lý Sơn, Côn Đảo, Kiên Hải) lấy theo vị trí. Phần mềm tự kiểm tra: 3.321/3.321 xã gắn đúng một tỉnh cũ thuộc danh sách hợp thành.

## 3. Số liệu thống kê

| Nguồn | Giấy phép | Dùng cho |
|---|---|---|
| Dữ liệu mở ĐVHC – Địa Chỉ Việt (https://diachiviet.com/du-lieu-mo/), dựng 02/11/2026, dữ liệu đến 20/9/2026 | CC BY 4.0 | Danh sách 3.321 đơn vị cấp xã, diện tích, dân số, nghị quyết; bảng chuyển đổi 10.618 xã cũ → mới |
| Nghị quyết 202/2025/QH15 (Điều 1) | Văn bản pháp luật | Diện tích, dân số của 23 địa phương hình thành sau sắp xếp |
| Bảng số liệu 34 tỉnh, thành công bố cùng đợt sắp xếp (Thư viện Pháp luật tổng hợp: https://thuvienphapluat.vn/lao-dong-tien-luong/danh-sach-34-tinh-thanh-moi-tu-20092026-dien-tich-tu-nhien-quy-mo-dan-so-ra-sao-65315.html; trùng khớp với Báo Lâm Đồng) | – | Diện tích, dân số của 11 địa phương không sắp xếp – **cần đối chiếu văn bản gốc** |

Đối chiếu chéo: số xã, phường, đặc khu của 34 tỉnh, thành trong hai bộ dữ liệu (Thang Le Quoc và Địa Chỉ Việt) trùng khớp hoàn toàn (3.321 = 2.599 xã + 709 phường + 13 đặc khu); số phường, xã của Bắc Ninh khớp tin VietnamPlus.

## 4. Thư viện mã nguồn mở
- D3.js v7.9 – ISC – https://d3js.org (thư mục `thu-vien/`, kèm giấy phép)
- topojson-client 3 – ISC – https://github.com/topojson/topojson-client
- mapshaper – MPL 2.0 – chỉ dùng khi dựng dữ liệu, không đóng gói

## 5. Kiến thức chung
Các mục *Địa hình nổi bật*, *Thế mạnh kinh tế*, *Địa danh*, biên giới, giáp biển (`du-lieu/thong-ke/dia-li-bo-sung.js`) là kiến thức phổ thông do phần mềm biên soạn ngắn gọn cho học sinh THCS; được gắn nhãn "Kiến thức chung" để thầy cô đối chiếu SGK.
