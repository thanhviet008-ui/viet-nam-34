/* Danh mục nguồn dữ liệu (hiển thị ở trang "Nguồn dữ liệu"). Ngày truy cập: 20/12/2026. */
window.VN34 = window.VN34 || {};
VN34.nguon = {
  ngayTruyCap: '20/12/2026',
  vanBan: [
    { ten: 'Nghị quyết số 202/2025/QH15 ngày 12/6/2025 của Quốc hội về việc sắp xếp đơn vị hành chính cấp tỉnh', dung: 'Danh sách 34 tỉnh, thành; các tỉnh, thành hợp thành; diện tích tự nhiên và quy mô dân số của 23 địa phương hình thành sau sắp xếp', lienKet: 'https://vanban.chinhphu.vn/?docid=213930&pageid=27160' },
    { ten: 'Quyết định số 19/2025/QĐ-TTg ngày 30/6/2025 của Thủ tướng Chính phủ (Bảng danh mục và mã số các đơn vị hành chính Việt Nam)', dung: 'Mã tỉnh, mã xã dùng làm khóa liên kết bản đồ – số liệu', lienKet: 'https://vanban.chinhphu.vn/?docid=214409&pageid=27160' },
    { ten: 'Các nghị quyết của Ủy ban Thường vụ Quốc hội về sắp xếp đơn vị hành chính cấp xã của 34 tỉnh, thành phố năm 2025 (số 1654/NQ-UBTVQH15 đến 1687/NQ-UBTVQH15)', dung: 'Danh sách, loại, diện tích, quy mô dân số của từng xã, phường, đặc khu' },
    { ten: 'Nghị quyết số 30/2026/QH16 (thành lập thành phố Đồng Nai, hiệu lực 30/4/2026); Nghị quyết số 36/2026/QH16 (thành lập thành phố Quảng Ninh, hiệu lực 01/9/2026); Nghị quyết số 39/2026/QH16 (thành lập thành phố Bắc Ninh, hiệu lực 20/9/2026)', dung: 'Loại đơn vị hành chính hiện hành của Đồng Nai, Quảng Ninh, Bắc Ninh' },
    { ten: 'Nghị quyết số 237/NQ-UBTVQH16 (2026) và Nghị quyết số 388/NQ-UBTVQH16 (hiệu lực 20/9/2026) – thành lập phường thuộc Đồng Nai, Bắc Ninh', dung: 'Số phường, số xã hiện hành (Bắc Ninh: 45 phường, 54 xã)' },
    { ten: 'Nghị quyết số 60-NQ/TW ngày 12/4/2025 Hội nghị lần thứ 11 Ban Chấp hành Trung ương Đảng khóa XIII', dung: 'Nơi đặt trung tâm chính trị – hành chính của 34 tỉnh, thành' },
    { ten: 'Nghị quyết số 306/NQ-CP (2025) của Chính phủ điều chỉnh Quy hoạch tổng thể quốc gia thời kỳ 2021–2030', dung: 'Phân chia 6 vùng kinh tế – xã hội' }
  ],
  banDo: [
    { ten: 'Bản đồ tham khảo đơn vị hành chính sau sắp xếp (sapnhap.bando.com.vn) – Nhà xuất bản Tài nguyên – Môi trường và Bản đồ Việt Nam, Bộ Nông nghiệp và Môi trường', dung: 'Nguồn gốc ranh giới 34 tỉnh, thành và 3.321 xã, phường, đặc khu (gồm Quần đảo Hoàng Sa, Quần đảo Trường Sa)' },
    { ten: 'Bộ dữ liệu mở "vietnamese-provinces-database" (Thang Le Quoc), giấy phép MIT – bản v5.2.0, cập nhật đến 388/NQ-UBTVQH16, tạo ngày 20/9/2026', dung: 'Tệp GeoJSON ranh giới tỉnh và xã đã chuyển đổi từ nguồn trên; danh mục ĐVHC', lienKet: 'https://github.com/thanglequoc/vietnamese-provinces-database' },
    { ten: 'Bộ dữ liệu GIS Việt Nam (Nguyễn Duy Liêm, Free-GIS-Data) – lớp 63 tỉnh, thành trước năm 2025', dung: 'Chỉ dùng để đối chiếu, xác định tỉnh cũ của 17 xã ven biển, hải đảo', lienKet: 'https://github.com/nguyenduy1133/Free-GIS-Data' }
  ],
  soLieu: [
    { ten: 'Dữ liệu mở đơn vị hành chính Việt Nam – Địa Chỉ Việt (diachiviet.com), giấy phép CC BY 4.0, dựng ngày 02/11/2026, dữ liệu đến 20/9/2026', dung: 'Danh sách 3.321 xã, phường, đặc khu kèm diện tích, dân số, nghị quyết; bảng chuyển đổi xã cũ → mới (để xác định tỉnh cũ)', lienKet: 'https://diachiviet.com/du-lieu-mo/' },
    { ten: 'Bảng số liệu diện tích, dân số 34 tỉnh, thành (công bố cùng đợt sắp xếp 2025; Thư viện Pháp luật tổng hợp)', dung: 'Diện tích, dân số của 11 địa phương không sắp xếp – CẦN ĐỐI CHIẾU văn bản gốc', lienKet: 'https://thuvienphapluat.vn/lao-dong-tien-luong/danh-sach-34-tinh-thanh-moi-tu-20092026-dien-tich-tu-nhien-quy-mo-dan-so-ra-sao-65315.html' }
  ],
  thuVien: [
    { ten: 'D3.js v7 (ISC) – vẽ bản đồ, biểu đồ' }, { ten: 'topojson-client (ISC) – đọc dữ liệu TopoJSON' }, { ten: 'mapshaper (MPL 2.0) – công cụ tối giản ranh giới khi dựng dữ liệu (không đóng gói trong phần mềm)' }
  ]
};
