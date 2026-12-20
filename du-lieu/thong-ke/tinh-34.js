/* =====================================================================
   SỐ LIỆU 34 TỈNH, THÀNH PHỐ TRỰC THUỘC TRUNG ƯƠNG
   Thầy cô có thể sửa tệp này bằng Notepad (lưu mã UTF-8). Xem HUONG-DAN-CAP-NHAT.md.

   - dienTich: diện tích tự nhiên (km²); danSo: quy mô dân số (người).
     + 23 địa phương hình thành sau sắp xếp: theo Điều 1 Nghị quyết 202/2025/QH15 (12/6/2025).
     + 11 địa phương không sắp xếp: theo bảng số liệu 34 tỉnh, thành công bố cùng đợt sắp xếp
       (cùng bộ số liệu của Đề án sắp xếp ĐVHC cấp tỉnh năm 2025) – nguonSo: "DA" → nên đối chiếu văn bản gốc.
     Hai nhóm dùng chung một bộ số liệu của đợt sắp xếp 2025, nên dùng được để xếp hạng.
   - Mật độ, thứ hạng, tỉ lệ so với cả nước: phần mềm TỰ TÍNH, không nhập tay.
   - Số xã, phường, đặc khu: phần mềm TỰ ĐẾM từ du-lieu/thong-ke/don-vi-cap-xa.js;
     tongCapXa dưới đây chỉ dùng để KIỂM TRA (phải khớp với số đếm được).
   - loai: loại đơn vị hiện hành. canCuLoai: văn bản làm thay đổi loại sau 01/7/2025 (nếu có).
   - trungTam: nơi đặt trung tâm chính trị – hành chính (Nghị quyết 60-NQ/TW ngày 12/4/2025).
   - vung: vùng kinh tế – xã hội theo Nghị quyết 306/NQ-CP (2025).
   ===================================================================== */
window.VN34 = window.VN34 || {};
VN34.capNhat = {
  ngay: '20/12/2026',
  ghiChu: 'Đơn vị hành chính cập nhật đến Nghị quyết 388/NQ-UBTVQH16 (hiệu lực 20/9/2026): cả nước có 34 đơn vị cấp tỉnh (9 thành phố, 25 tỉnh) và 3.321 đơn vị cấp xã.'
};
VN34.tinh = [
  { ma: '91', ten: 'An Giang', tenDayDu: 'Tỉnh An Giang', loai: 'Tỉnh', sapNhap: ['An Giang', 'Kiên Giang'], dienTich: 9888.91, danSo: 4952238, nguonSo: 'NQ202', tongCapXa: 102, trungTam: 'Kiên Giang (cũ)', vung: 'Đồng bằng sông Cửu Long' },
  { ma: '24', ten: 'Bắc Ninh', tenDayDu: 'Thành phố Bắc Ninh', loai: 'Thành phố', canCuLoai: 'Nghị quyết 39/2026/QH16 – thành lập thành phố Bắc Ninh trực thuộc Trung ương, hiệu lực 20/9/2026', sapNhap: ['Bắc Giang', 'Bắc Ninh'], dienTich: 4718.60, danSo: 3619433, nguonSo: 'NQ202', tongCapXa: 99, trungTam: 'Bắc Giang (cũ)', vung: 'Đồng bằng sông Hồng' },
  { ma: '96', ten: 'Cà Mau', tenDayDu: 'Tỉnh Cà Mau', loai: 'Tỉnh', sapNhap: ['Bạc Liêu', 'Cà Mau'], dienTich: 7942.39, danSo: 2606672, nguonSo: 'NQ202', tongCapXa: 64, trungTam: 'Cà Mau (cũ)', vung: 'Đồng bằng sông Cửu Long' },
  { ma: '04', ten: 'Cao Bằng', tenDayDu: 'Tỉnh Cao Bằng', loai: 'Tỉnh', sapNhap: [], dienTich: 6700.39, danSo: 573119, nguonSo: 'DA', tongCapXa: 56, trungTam: 'Cao Bằng', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '92', ten: 'Cần Thơ', tenDayDu: 'Thành phố Cần Thơ', loai: 'Thành phố', sapNhap: ['Cần Thơ', 'Sóc Trăng', 'Hậu Giang'], dienTich: 6360.83, danSo: 4199824, nguonSo: 'NQ202', tongCapXa: 103, trungTam: 'Cần Thơ (cũ)', vung: 'Đồng bằng sông Cửu Long' },
  { ma: '48', ten: 'Đà Nẵng', tenDayDu: 'Thành phố Đà Nẵng', loai: 'Thành phố', sapNhap: ['Quảng Nam', 'Đà Nẵng'], dienTich: 11859.59, danSo: 3065628, nguonSo: 'NQ202', tongCapXa: 94, trungTam: 'Đà Nẵng (cũ)', vung: 'Duyên hải Nam Trung Bộ và Tây Nguyên' },
  { ma: '66', ten: 'Đắk Lắk', tenDayDu: 'Tỉnh Đắk Lắk', loai: 'Tỉnh', sapNhap: ['Phú Yên', 'Đắk Lắk'], dienTich: 18096.40, danSo: 3346853, nguonSo: 'NQ202', tongCapXa: 102, trungTam: 'Đắk Lắk (cũ)', vung: 'Duyên hải Nam Trung Bộ và Tây Nguyên' },
  { ma: '11', ten: 'Điện Biên', tenDayDu: 'Tỉnh Điện Biên', loai: 'Tỉnh', sapNhap: [], dienTich: 9539.93, danSo: 673091, nguonSo: 'DA', tongCapXa: 45, trungTam: 'Điện Biên', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '75', ten: 'Đồng Nai', tenDayDu: 'Thành phố Đồng Nai', loai: 'Thành phố', canCuLoai: 'Nghị quyết 30/2026/QH16 – thành lập thành phố Đồng Nai trực thuộc Trung ương, hiệu lực 30/4/2026', sapNhap: ['Bình Phước', 'Đồng Nai'], dienTich: 12737.18, danSo: 4491408, nguonSo: 'NQ202', tongCapXa: 95, trungTam: 'Đồng Nai (cũ)', vung: 'Đông Nam Bộ' },
  { ma: '82', ten: 'Đồng Tháp', tenDayDu: 'Tỉnh Đồng Tháp', loai: 'Tỉnh', sapNhap: ['Tiền Giang', 'Đồng Tháp'], dienTich: 5938.64, danSo: 4370046, nguonSo: 'NQ202', tongCapXa: 102, trungTam: 'Tiền Giang (cũ)', vung: 'Đồng bằng sông Cửu Long' },
  { ma: '52', ten: 'Gia Lai', tenDayDu: 'Tỉnh Gia Lai', loai: 'Tỉnh', sapNhap: ['Bình Định', 'Gia Lai'], dienTich: 21576.53, danSo: 3583693, nguonSo: 'NQ202', tongCapXa: 135, trungTam: 'Bình Định (cũ)', vung: 'Duyên hải Nam Trung Bộ và Tây Nguyên' },
  { ma: '01', ten: 'Hà Nội', tenDayDu: 'Thành phố Hà Nội', loai: 'Thành phố', sapNhap: [], dienTich: 3359.84, danSo: 8807523, nguonSo: 'DA', tongCapXa: 126, trungTam: 'Hà Nội', vung: 'Đồng bằng sông Hồng' },
  { ma: '42', ten: 'Hà Tĩnh', tenDayDu: 'Tỉnh Hà Tĩnh', loai: 'Tỉnh', sapNhap: [], dienTich: 5994.45, danSo: 1622901, nguonSo: 'DA', tongCapXa: 69, trungTam: 'Hà Tĩnh', vung: 'Bắc Trung Bộ' },
  { ma: '31', ten: 'Hải Phòng', tenDayDu: 'Thành phố Hải Phòng', loai: 'Thành phố', sapNhap: ['Hải Dương', 'Hải Phòng'], dienTich: 3194.72, danSo: 4664124, nguonSo: 'NQ202', tongCapXa: 114, trungTam: 'Hải Phòng (cũ)', vung: 'Đồng bằng sông Hồng' },
  { ma: '79', ten: 'Hồ Chí Minh', tenDayDu: 'Thành phố Hồ Chí Minh', loai: 'Thành phố', sapNhap: ['Bà Rịa – Vũng Tàu', 'Bình Dương', 'TP. Hồ Chí Minh'], dienTich: 6772.59, danSo: 14002598, nguonSo: 'NQ202', tongCapXa: 168, trungTam: 'TP. Hồ Chí Minh (cũ)', vung: 'Đông Nam Bộ' },
  { ma: '46', ten: 'Huế', tenDayDu: 'Thành phố Huế', loai: 'Thành phố', sapNhap: [], dienTich: 4947.11, danSo: 1432986, nguonSo: 'DA', tongCapXa: 40, trungTam: 'Huế', vung: 'Bắc Trung Bộ' },
  { ma: '33', ten: 'Hưng Yên', tenDayDu: 'Tỉnh Hưng Yên', loai: 'Tỉnh', sapNhap: ['Thái Bình', 'Hưng Yên'], dienTich: 2514.81, danSo: 3567943, nguonSo: 'NQ202', tongCapXa: 104, trungTam: 'Hưng Yên (cũ)', vung: 'Đồng bằng sông Hồng' },
  { ma: '56', ten: 'Khánh Hòa', tenDayDu: 'Tỉnh Khánh Hòa', loai: 'Tỉnh', sapNhap: ['Ninh Thuận', 'Khánh Hòa'], dienTich: 8555.86, danSo: 2243554, nguonSo: 'NQ202', tongCapXa: 65, trungTam: 'Khánh Hòa (cũ)', vung: 'Duyên hải Nam Trung Bộ và Tây Nguyên' },
  { ma: '12', ten: 'Lai Châu', tenDayDu: 'Tỉnh Lai Châu', loai: 'Tỉnh', sapNhap: [], dienTich: 9068.73, danSo: 512601, nguonSo: 'DA', tongCapXa: 38, trungTam: 'Lai Châu', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '20', ten: 'Lạng Sơn', tenDayDu: 'Tỉnh Lạng Sơn', loai: 'Tỉnh', sapNhap: [], dienTich: 8310.18, danSo: 881384, nguonSo: 'DA', tongCapXa: 65, trungTam: 'Lạng Sơn', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '15', ten: 'Lào Cai', tenDayDu: 'Tỉnh Lào Cai', loai: 'Tỉnh', sapNhap: ['Yên Bái', 'Lào Cai'], dienTich: 13256.92, danSo: 1778785, nguonSo: 'NQ202', tongCapXa: 99, trungTam: 'Yên Bái (cũ)', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '68', ten: 'Lâm Đồng', tenDayDu: 'Tỉnh Lâm Đồng', loai: 'Tỉnh', sapNhap: ['Đắk Nông', 'Bình Thuận', 'Lâm Đồng'], dienTich: 24233.07, danSo: 3872999, nguonSo: 'NQ202', tongCapXa: 124, trungTam: 'Lâm Đồng (cũ)', vung: 'Duyên hải Nam Trung Bộ và Tây Nguyên' },
  { ma: '40', ten: 'Nghệ An', tenDayDu: 'Tỉnh Nghệ An', loai: 'Tỉnh', sapNhap: [], dienTich: 16486.49, danSo: 3831694, nguonSo: 'DA', tongCapXa: 130, trungTam: 'Nghệ An', vung: 'Bắc Trung Bộ' },
  { ma: '37', ten: 'Ninh Bình', tenDayDu: 'Tỉnh Ninh Bình', loai: 'Tỉnh', sapNhap: ['Hà Nam', 'Nam Định', 'Ninh Bình'], dienTich: 3942.62, danSo: 4412264, nguonSo: 'NQ202', tongCapXa: 129, trungTam: 'Ninh Bình (cũ)', vung: 'Đồng bằng sông Hồng' },
  { ma: '25', ten: 'Phú Thọ', tenDayDu: 'Tỉnh Phú Thọ', loai: 'Tỉnh', sapNhap: ['Vĩnh Phúc', 'Hòa Bình', 'Phú Thọ'], dienTich: 9361.38, danSo: 4022638, nguonSo: 'NQ202', tongCapXa: 148, trungTam: 'Phú Thọ (cũ)', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '51', ten: 'Quảng Ngãi', tenDayDu: 'Tỉnh Quảng Ngãi', loai: 'Tỉnh', sapNhap: ['Kon Tum', 'Quảng Ngãi'], dienTich: 14832.55, danSo: 2161755, nguonSo: 'NQ202', tongCapXa: 96, trungTam: 'Quảng Ngãi (cũ)', vung: 'Duyên hải Nam Trung Bộ và Tây Nguyên' },
  { ma: '22', ten: 'Quảng Ninh', tenDayDu: 'Thành phố Quảng Ninh', loai: 'Thành phố', canCuLoai: 'Nghị quyết 36/2026/QH16 – thành lập thành phố Quảng Ninh trực thuộc Trung ương, hiệu lực 01/9/2026', sapNhap: [], dienTich: 6207.93, danSo: 1497447, nguonSo: 'DA', tongCapXa: 54, trungTam: 'Quảng Ninh', vung: 'Đồng bằng sông Hồng' },
  { ma: '44', ten: 'Quảng Trị', tenDayDu: 'Tỉnh Quảng Trị', loai: 'Tỉnh', sapNhap: ['Quảng Bình', 'Quảng Trị'], dienTich: 12700.00, danSo: 1870845, nguonSo: 'NQ202', tongCapXa: 78, trungTam: 'Quảng Bình (cũ)', vung: 'Bắc Trung Bộ' },
  { ma: '14', ten: 'Sơn La', tenDayDu: 'Tỉnh Sơn La', loai: 'Tỉnh', sapNhap: [], dienTich: 14109.83, danSo: 1404587, nguonSo: 'DA', tongCapXa: 75, trungTam: 'Sơn La', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '80', ten: 'Tây Ninh', tenDayDu: 'Tỉnh Tây Ninh', loai: 'Tỉnh', sapNhap: ['Long An', 'Tây Ninh'], dienTich: 8536.44, danSo: 3254170, nguonSo: 'NQ202', tongCapXa: 96, trungTam: 'Long An (cũ)', vung: 'Đông Nam Bộ' },
  { ma: '38', ten: 'Thanh Hóa', tenDayDu: 'Tỉnh Thanh Hóa', loai: 'Tỉnh', sapNhap: [], dienTich: 11114.71, danSo: 4324783, nguonSo: 'DA', tongCapXa: 166, trungTam: 'Thanh Hóa', vung: 'Bắc Trung Bộ' },
  { ma: '19', ten: 'Thái Nguyên', tenDayDu: 'Tỉnh Thái Nguyên', loai: 'Tỉnh', sapNhap: ['Bắc Kạn', 'Thái Nguyên'], dienTich: 8375.21, danSo: 1799489, nguonSo: 'NQ202', tongCapXa: 92, trungTam: 'Thái Nguyên (cũ)', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '08', ten: 'Tuyên Quang', tenDayDu: 'Tỉnh Tuyên Quang', loai: 'Tỉnh', sapNhap: ['Hà Giang', 'Tuyên Quang'], dienTich: 13795.50, danSo: 1865270, nguonSo: 'NQ202', tongCapXa: 124, trungTam: 'Tuyên Quang (cũ)', vung: 'Trung du và miền núi phía Bắc' },
  { ma: '86', ten: 'Vĩnh Long', tenDayDu: 'Tỉnh Vĩnh Long', loai: 'Tỉnh', sapNhap: ['Bến Tre', 'Vĩnh Long', 'Trà Vinh'], dienTich: 6296.20, danSo: 4257581, nguonSo: 'NQ202', tongCapXa: 124, trungTam: 'Vĩnh Long (cũ)', vung: 'Đồng bằng sông Cửu Long' }
];
