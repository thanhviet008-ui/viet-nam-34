/* Điều khiển chung: chuyển trang, 34 nút chọn, tìm kiếm, chế độ giáo viên, sáng/tối, toàn màn hình. */
(function () {
  const VN = window.VN34, dl = VN.dl, BD = VN.banDo;
  const app = VN.app = {};
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  let maChon = null;

  // ---------- chuyển trang ----------
  app.moTrang = function (ten) {
    $$('.muc').forEach(b => b.classList.toggle('dang-chon', b.dataset.trang === ten));
    $$('.trang').forEach(s => s.classList.toggle('dang-hien', s.id === 'trang-' + ten));
    if (ten === 'kham-pha') BD.veLai();
    if (ten === 'xep-hang') VN.xepHang.ve();
    if (ten === 'so-sanh') VN.soSanh.ve();
    if (ten === 'luyen-tap') VN.luyenTap.moDau();
    if (ten === 'nguon') veNguon();
    try { history.replaceState(null, '', '#' + ten + (ten === 'kham-pha' && maChon ? '/' + maChon : '')); } catch (e) { }
  };
  $$('.muc').forEach(b => b.addEventListener('click', () => app.moTrang(b.dataset.trang)));

  // ---------- 34 nút chọn ----------
  const luoi = $('#luoi-nut-tinh');
  luoi.innerHTML = dl.tinhTheoTen.map(t => `<button class="nut-tinh" role="option" data-ma="${t.ma}" title="${t.tenDayDu}${t.daSapNhap ? ' – hợp thành từ ' + t.sapNhap.join(', ') : ' – không sáp nhập'}">${t.ten}<span class="cham ${t.daSapNhap ? 'cham-sn' : 'cham-ksn'}"></span></button>`).join('');
  luoi.addEventListener('click', e => { const b = e.target.closest('.nut-tinh'); if (b) app.chonTinh(b.dataset.ma); });

  app.chonTinh = function (ma, moTrang) {
    maChon = ma;
    $$('.nut-tinh').forEach(b => { b.classList.toggle('dang-chon', b.dataset.ma === ma); b.setAttribute('aria-selected', b.dataset.ma === ma); });
    if (moTrang || !$('#trang-kham-pha').classList.contains('dang-hien')) {
      $$('.muc').forEach(b => b.classList.toggle('dang-chon', b.dataset.trang === 'kham-pha'));
      $$('.trang').forEach(s => s.classList.toggle('dang-hien', s.id === 'trang-kham-pha'));
    }
    BD.danhDau(ma);
    $('#nhom-che-do-qg').hidden = true; $('#nhom-che-do-tinh').hidden = false;
    BD.veTinh(ma);
    VN.thongTin.tinh(ma);
    try { history.replaceState(null, '', '#kham-pha/' + ma); } catch (e) { }
    if (innerWidth < 1100) $('#ban-do').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  app.toanQuoc = function () {
    maChon = null; BD.danhDau(null);
    $$('.nut-tinh').forEach(b => b.classList.remove('dang-chon'));
    $('#nhom-che-do-qg').hidden = false; $('#nhom-che-do-tinh').hidden = true;
    BD.veToanQuoc(); VN.thongTin.tongQuat();
    try { history.replaceState(null, '', '#kham-pha'); } catch (e) { }
  };
  $('#nut-toan-quoc').addEventListener('click', app.toanQuoc);

  // ---------- tìm kiếm ----------
  const oTim = $('#o-tim-tinh');
  oTim.addEventListener('input', () => {
    const q = dl.boDau(oTim.value);
    $$('.nut-tinh').forEach(b => { const t = dl.theoMa.get(b.dataset.ma); b.classList.toggle('mo', !!q && !t.khoa.includes(q)); });
  });
  oTim.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = dl.boDau(oTim.value);
      const kq = dl.tinhTheoTen.filter(t => t.khoa.includes(q));
      const dung = kq.find(t => dl.boDau(t.ten).startsWith(q)) || kq[0];
      if (dung) app.chonTinh(dung.ma);
    }
    if (e.key === 'Escape') { oTim.value = ''; oTim.dispatchEvent(new Event('input')); }
  });

  // ---------- chế độ bản đồ, bật/tắt ----------
  $$('#nhom-che-do-qg .nut-chuyen').forEach(b => b.addEventListener('click', () => {
    $$('#nhom-che-do-qg .nut-chuyen').forEach(x => x.classList.toggle('dang-chon', x === b));
    BD.veToanQuoc(b.dataset.lop);
  }));
  $$('#nhom-che-do-tinh .nut-chuyen').forEach(b => b.addEventListener('click', () => {
    $$('#nhom-che-do-tinh .nut-chuyen').forEach(x => x.classList.toggle('dang-chon', x === b));
    if (maChon) BD.veTinh(maChon, +b.dataset.cheDo);
  }));
  const tt = BD.trangThai;
  $('#bat-ten').addEventListener('change', e => { tt.ten = e.target.checked; BD.batTat(); });
  $('#bat-ranh-cu').addEventListener('change', e => { tt.ranhCu = e.target.checked; BD.veLai(); });
  $('#bat-ranh-moi').addEventListener('change', e => { tt.ranhMoi = e.target.checked; BD.veLai(); });
  $('#xuat-png').addEventListener('click', BD.xuatPNG);
  $('#xuat-svg').addEventListener('click', BD.xuatSVG);
  $('#xuat-pdf').addEventListener('click', VN.thongTin.inPDF);

  // ---------- hộp thoại ----------
  const hop = $('#hop-thoai');
  app.moHopThoai = () => { hop.hidden = false; };
  app.dongHopThoai = () => { hop.hidden = true; };
  hop.addEventListener('click', e => { if (e.target === hop || e.target.closest('.dong-hop-thoai')) app.dongHopThoai(); });

  // ---------- giao diện sáng / tối ----------
  const luu = (k, v) => { try { localStorage.setItem('vn34-' + k, v); } catch (e) { } };
  const doc = k => { try { return localStorage.getItem('vn34-' + k); } catch (e) { return null; } };
  function datGiaoDien(g) {
    document.documentElement.dataset.giaoDien = g;
    $('#nut-giao-dien').textContent = g === 'toi' ? '☀️' : '🌙';
    luu('giao-dien', g);
  }
  datGiaoDien(doc('giao-dien') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'toi' : 'sang'));
  $('#nut-giao-dien').addEventListener('click', () => { datGiaoDien(document.documentElement.dataset.giaoDien === 'toi' ? 'sang' : 'toi'); if ($('#trang-kham-pha').classList.contains('dang-hien')) BD.veLai(); });

  // ---------- toàn màn hình ----------
  function toanManHinh() {
    if (!document.fullscreenElement) (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen || (() => { })).call(document.documentElement);
    else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }
  $('#nut-toan-man-hinh').addEventListener('click', toanManHinh);
  document.addEventListener('fullscreenchange', () => {
    document.body.classList.toggle('trinh-chieu', !!document.fullscreenElement);
    $('#nut-toan-man-hinh').classList.toggle('dang-bat', !!document.fullscreenElement);
    setTimeout(BD.veLai, 200);
  });

  // ---------- chế độ giáo viên ----------
  $('#nut-giao-vien').addEventListener('click', () => { const t = $('#thanh-giao-vien'); t.hidden = !t.hidden; $('#nut-giao-vien').classList.toggle('dang-bat', !t.hidden); });
  $('#gv-dong').addEventListener('click', () => { $('#thanh-giao-vien').hidden = true; $('#nut-giao-vien').classList.remove('dang-bat'); });
  function capNhatGV() {
    document.body.classList.toggle('an-ten', $('#gv-an-ten').checked);
    document.body.classList.toggle('an-tt', $('#gv-an-thong-tin').checked);
    if (maChon) { VN.thongTin.tinh(maChon); BD.veTinh(maChon); } else BD.veLai();
  }
  $('#gv-an-ten').addEventListener('change', capNhatGV);
  $('#gv-an-thong-tin').addEventListener('change', capNhatGV);
  $('#gv-ngau-nhien').addEventListener('click', () => app.chonTinh(dl.tinh[Math.floor(Math.random() * 34)].ma));
  $('#gv-hien-dap-an').addEventListener('click', () => {
    $('#gv-an-ten').checked = false; $('#gv-an-thong-tin').checked = false; capNhatGV();
  });

  // ---------- phím tắt ----------
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'f' || e.key === 'F') toanManHinh();
    if (e.key === 'Escape') app.dongHopThoai();
    if (e.key === '/') { e.preventDefault(); oTim.focus(); }
  });

  // ---------- trang nguồn + kết quả tự kiểm tra ----------
  function veNguon() {
    const n = VN.nguon, kt = dl.kiemTra();
    const ds = a => '<ol>' + a.map(x => `<li><b>${x.ten}</b>${x.dung ? '<br><span class="ghi-chu">Dùng cho: ' + x.dung + '</span>' : ''}${x.lienKet ? `<br><a href="${x.lienKet}" target="_blank" rel="noopener">${x.lienKet}</a>` : ''}</li>`).join('') + '</ol>';
    $('#nguon-noi-dung').innerHTML = `
      <div class="the"><h3>🗓️ Thời điểm cập nhật</h3><p>${VN.capNhat.ghiChu}</p><p class="ghi-chu">Ngày dựng dữ liệu và truy cập nguồn: ${n.ngayTruyCap}. Khi có nghị quyết mới về đơn vị hành chính, xem HUONG-DAN-CAP-NHAT.md trong thư mục phần mềm.</p></div>
      <div class="the"><h3>✅ Kết quả tự kiểm tra dữ liệu (chạy mỗi lần mở phần mềm)</h3><ul class="ket-qua-kt">${kt.map(k => `<li class="${k.dat ? 'dat' : 'loi'}"><b>${k.muc}</b>${k.ct ? ' – ' + k.ct : ''}</li>`).join('')}</ul></div>
      <div class="the"><h3>📜 Văn bản pháp lý</h3>${ds(n.vanBan)}</div>
      <div class="the"><h3>🗺️ Dữ liệu bản đồ</h3>${ds(n.banDo)}
        <p class="ghi-chu">Ranh giới được tối giản (giữ khoảng 8% số điểm, có giữ hình dạng và giữ chung đường ranh giới giữa các xã, các tỉnh) để phần mềm nhẹ và chạy nhanh. Đây là bản đồ phục vụ dạy học, không thay thế bản đồ hành chính chính thức do cơ quan nhà nước có thẩm quyền phát hành. Lãnh thổ thể hiện Quần đảo Hoàng Sa (TP. Đà Nẵng) và Quần đảo Trường Sa (tỉnh Khánh Hòa) theo nguồn dữ liệu trên; phần mềm không vẽ ranh giới nước ngoài.</p></div>
      <div class="the"><h3>📊 Số liệu thống kê</h3>${ds(n.soLieu)}
        <p class="ghi-chu">Diện tích, dân số dùng để xếp hạng lấy từ cùng một bộ số liệu của đợt sắp xếp 2025 (23 địa phương theo Điều 1 Nghị quyết 202/2025/QH15; 11 địa phương không sắp xếp theo bảng số liệu công bố cùng đợt). Mật độ, thứ hạng, tỉ lệ do phần mềm tự tính. Tổng diện tích, dân số "cả nước" là tổng 34 địa phương theo bộ số liệu này.</p></div>
      <div class="the"><h3>🧩 Thư viện mã nguồn mở</h3>${ds(n.thuVien)}</div>
      <div class="the"><h3>⚠️ Phần chưa có dữ liệu xác thực</h3><ul class="ds-gach">
        <li>Tọa độ trụ sở cơ quan hành chính cấp tỉnh: chưa có nguồn xác thực, nên bản đồ chỉ ghi nơi đặt trung tâm theo Nghị quyết 60-NQ/TW, không đánh dấu điểm.</li>
        <li>Diện tích, dân số của 11 địa phương không sắp xếp: chưa đối chiếu được với văn bản gốc trên Cổng thông tin Chính phủ (nhãn "cần đối chiếu").</li>
        <li>Diện tích, dân số cấp xã: theo các nghị quyết năm 2025; Đặc khu Hoàng Sa không có số liệu dân số.</li>
        <li>Phần "Địa hình, thế mạnh kinh tế, địa danh" là kiến thức phổ thông do phần mềm biên soạn, thầy cô nên đối chiếu SGK.</li></ul></div>`;
  }

  // ---------- khởi động ----------
  VN.soSanh.khoiTao();
  const h = location.hash.replace('#', '').split('/');
  if (h[0] && h[0] !== 'kham-pha' && document.getElementById('trang-' + h[0])) app.moTrang(h[0]);
  if (h[0] === 'kham-pha' && h[1] && dl.theoMa.has(h[1])) app.chonTinh(h[1]); else app.toanQuoc();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
})();
