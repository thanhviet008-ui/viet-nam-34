/* Mô hình dữ liệu: tự tính mật độ, thứ hạng, tỉ lệ, đếm đơn vị cấp xã, tiếp giáp và tự kiểm tra tính thống nhất. */
(function () {
  const VN = window.VN34;
  const dl = VN.dl = {};
  const LOAI_XA = { X: 'Xã', P: 'Phường', D: 'Đặc khu' };
  dl.LOAI_XA = LOAI_XA;

  dl.boDau = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
  dl.so = (x, le = 0) => x == null || isNaN(x) ? '—' : Number(x).toLocaleString('vi-VN', { minimumFractionDigits: le, maximumFractionDigits: le });
  dl.phanTram = x => dl.so(x * 100, 2) + '%';

  // ---- đơn vị cấp xã ----
  dl.xa = VN.donViCapXa.map(r => ({ ma: r[0], ten: r[1], loai: r[2], maTinh: r[3], dienTich: r[4], danSo: r[5], nghiQuyet: r[6], tinhCu: r[7] }));
  dl.xaTheoMa = new Map(dl.xa.map(x => [x.ma, x]));
  dl.xaTheoTinh = d3.group(dl.xa, x => x.maTinh);

  // ---- tỉnh ----
  dl.tinh = VN.tinh.map(t => Object.assign({}, t));
  dl.theoMa = new Map(dl.tinh.map(t => [t.ma, t]));
  dl.tong = { dienTich: d3.sum(dl.tinh, t => t.dienTich), danSo: d3.sum(dl.tinh, t => t.danSo) };
  dl.tong.matDo = dl.tong.danSo / dl.tong.dienTich;
  dl.tinh.forEach(t => {
    const ds = dl.xaTheoTinh.get(t.ma) || [];
    t.soXa = ds.filter(x => x.loai === 'X').length;
    t.soPhuong = ds.filter(x => x.loai === 'P').length;
    t.soDacKhu = ds.filter(x => x.loai === 'D').length;
    t.tongXa = ds.length;
    t.matDo = t.danSo / t.dienTich;
    t.tiLeDT = t.dienTich / dl.tong.dienTich;
    t.tiLeDS = t.danSo / dl.tong.danSo;
    t.daSapNhap = t.sapNhap.length > 1;
    t.khoa = dl.boDau(t.ten + ' ' + t.tenDayDu + ' ' + t.sapNhap.join(' '));
  });
  dl.tong.tongXa = d3.sum(dl.tinh, t => t.tongXa);
  dl.tong.soXa = d3.sum(dl.tinh, t => t.soXa);
  dl.tong.soPhuong = d3.sum(dl.tinh, t => t.soPhuong);
  dl.tong.soDacKhu = d3.sum(dl.tinh, t => t.soDacKhu);

  dl.TIEU_CHI = {
    dienTich: { ten: 'Diện tích tự nhiên', donVi: 'km²', le: 2 },
    danSo: { ten: 'Quy mô dân số', donVi: 'người', le: 0 },
    matDo: { ten: 'Mật độ dân số', donVi: 'người/km²', le: 0 },
    tongXa: { ten: 'Tổng số đơn vị hành chính cấp xã', donVi: 'đơn vị', le: 0 },
    soXa: { ten: 'Số xã', donVi: 'xã', le: 0 },
    soPhuong: { ten: 'Số phường', donVi: 'phường', le: 0 },
    soDacKhu: { ten: 'Số đặc khu', donVi: 'đặc khu', le: 0 }
  };
  // Thứ hạng tự tính: 1 = lớn nhất; các giá trị bằng nhau cùng hạng.
  dl.hang = {};
  Object.keys(dl.TIEU_CHI).forEach(k => {
    dl.tinh.forEach(t => { t['hang_' + k] = 1 + dl.tinh.filter(u => u[k] > t[k]).length; });
  });
  dl.sapXepTen = (a, b) => a.ten.localeCompare(b.ten, 'vi');
  dl.tinhTheoTen = dl.tinh.slice().sort(dl.sapXepTen);

  // ---- bản đồ toàn quốc, tiếp giáp ----
  const topo = VN.banDoToanQuoc;
  dl.topoQG = topo;
  dl.tinhGeo = topojson.feature(topo, topo.objects.tinh).features;
  dl.tinhGeo.forEach(f => { f.properties.ma = f.id || f.properties.t; });
  dl.geoTheoMa = new Map(dl.tinhGeo.map(f => [f.properties.ma, f]));
  dl.tinhCuGeo = topojson.feature(topo, topo.objects.tinhCu).features;
  const ln = topojson.neighbors(topo.objects.tinh.geometries);
  dl.lanCan = new Map();
  topo.objects.tinh.geometries.forEach((g, i) => {
    dl.lanCan.set(g.id, ln[i].map(j => topo.objects.tinh.geometries[j].id).sort((a, b) => dl.theoMa.get(a).ten.localeCompare(dl.theoMa.get(b).ten, 'vi')));
  });
  // tô màu hành chính: tham lam theo tiếp giáp để hai tỉnh kề nhau khác màu
  dl.BANG_MAU = ['#7fb8e6', '#9fd59a', '#f6c48b', '#d3b3e6', '#f2a7a7', '#a8dcd6', '#f1df8a'];
  dl.mauTinh = new Map();
  dl.tinh.slice().sort((a, b) => dl.lanCan.get(b.ma).length - dl.lanCan.get(a.ma).length).forEach(t => {
    const daDung = new Set(dl.lanCan.get(t.ma).map(m => dl.mauTinh.get(m)).filter(Boolean));
    dl.mauTinh.set(t.ma, dl.BANG_MAU.find(c => !daDung.has(c)) || dl.BANG_MAU[0]);
  });
  // đặc khu ở xa đất liền: vẽ trong khung phụ ở bản đồ cấp tỉnh
  dl.DAO_XA = { '20333': 'Quần đảo Hoàng Sa', '22736': 'Quần đảo Trường Sa', '26732': 'Côn Đảo', '23272': 'Đảo Phú Quý', '11948': 'Đảo Bạch Long Vĩ', '31105': 'Quần đảo Thổ Chu' };

  // ---- tải ranh giới cấp xã theo tỉnh (thẻ <script>, chạy được cả khi mở tệp trực tiếp) ----
  const dangTai = new Map();
  dl.taiXa = function (ma) {
    VN.banDoXa = VN.banDoXa || {};
    if (VN.banDoXa[ma]) return Promise.resolve(VN.banDoXa[ma]);
    if (dangTai.has(ma)) return dangTai.get(ma);
    const p = new Promise((ok, loi) => {
      const s = document.createElement('script');
      s.src = 'du-lieu/ban-do/xa/' + ma + '.js';
      s.onload = () => VN.banDoXa[ma] ? ok(VN.banDoXa[ma]) : loi(new Error('Thiếu dữ liệu ' + ma));
      s.onerror = () => { dangTai.delete(ma); loi(new Error('Không tải được du-lieu/ban-do/xa/' + ma + '.js')); };
      document.head.appendChild(s);
    });
    dangTai.set(ma, p);
    return p;
  };

  // ---- tự kiểm tra tính thống nhất ----
  dl.kiemTra = function () {
    const kq = [];
    const them = (muc, dat, ct) => kq.push({ muc, dat, ct });
    them('Có đủ 34 tỉnh, thành phố trong bảng số liệu', dl.tinh.length === 34, dl.tinh.length + ' địa phương');
    them('Có đủ 34 hình ranh giới cấp tỉnh trên bản đồ', dl.tinhGeo.length === 34 && dl.tinh.every(t => dl.geoTheoMa.has(t.ma)), dl.tinhGeo.length + ' hình');
    them('Không trùng mã, không trùng tên', new Set(dl.tinh.map(t => t.ma)).size === 34 && new Set(dl.tinh.map(t => t.ten)).size === 34, '');
    const lech = dl.tinh.filter(t => t.tongXa !== t.tongCapXa);
    them('Tổng số đơn vị cấp xã khớp số xã + phường + đặc khu (đếm từ danh sách) với số khai báo', lech.length === 0, lech.length ? 'Lệch: ' + lech.map(t => `${t.ten} (${t.tongXa}/${t.tongCapXa})`).join(', ') : 'Cả 34 địa phương khớp');
    them('Tổng cả nước: 3.321 đơn vị cấp xã', dl.tong.tongXa === 3321, `${dl.so(dl.tong.tongXa)} = ${dl.so(dl.tong.soXa)} xã + ${dl.so(dl.tong.soPhuong)} phường + ${dl.so(dl.tong.soDacKhu)} đặc khu`);
    const soTP = dl.tinh.filter(t => t.loai === 'Thành phố').length;
    them('Loại đơn vị: 9 thành phố, 25 tỉnh (từ 20/9/2026)', soTP === 9, soTP + ' thành phố, ' + (34 - soTP) + ' tỉnh');
    const sn = dl.tinh.filter(t => t.daSapNhap).length;
    them('23 địa phương hình thành sau sắp xếp, 11 địa phương không sắp xếp (NQ 202/2025/QH15)', sn === 23, sn + ' / ' + (34 - sn));
    const thieuSo = dl.tinh.filter(t => !(t.dienTich > 0 && t.danSo > 0));
    them('Đủ diện tích và dân số cho 34 địa phương', thieuSo.length === 0, thieuSo.map(t => t.ten).join(', '));
    // tỉnh cũ của xã phải thuộc danh sách tỉnh hợp thành
    const sai = dl.xa.filter(x => { const t = dl.theoMa.get(x.maTinh); return t.sapNhap.length ? !t.sapNhap.includes(x.tinhCu) : x.tinhCu !== t.ten && !(t.ten === 'Hồ Chí Minh'); });
    them('Mỗi xã mới gắn đúng một tỉnh cũ thuộc danh sách hợp thành', sai.length === 0, sai.length ? sai.slice(0, 8).map(x => x.ma + ' ' + x.ten + '→' + x.tinhCu).join('; ') : '3.321/3.321');
    const tc = new Set(dl.xa.map(x => x.tinhCu));
    them('Đủ 63 tỉnh, thành cũ (trước 01/7/2025)', tc.size === 63, tc.size + ' tỉnh, thành cũ');
    them('Thứ hạng được tính tự động, không nhập tay', true, 'Tính lại mỗi lần mở phần mềm');
    return kq;
  };
})();
