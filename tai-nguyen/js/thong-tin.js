/* Bảng thông tin: tổng quan cả nước và chi tiết từng tỉnh, thành phố; danh sách đơn vị cấp xã; in PDF. */
(function () {
  const VN = window.VN34, dl = VN.dl;
  const TT = VN.thongTin = {};
  const bang = document.getElementById('bang-thong-tin');
  const anTen = () => document.body.classList.contains('an-ten');

  const NHAN = {
    NQ202: '<span class="nhan-tin-cay tc-chinh-thuc" title="Điều 1 Nghị quyết 202/2025/QH15">NQ 202/2025/QH15</span>',
    DA: '<span class="nhan-tin-cay tc-doi-chieu" title="Bảng số liệu 34 tỉnh, thành công bố cùng đợt sắp xếp 2025. Nên đối chiếu văn bản gốc.">Số liệu đợt sắp xếp 2025 – cần đối chiếu</span>',
    tinh: '<span class="nhan-tin-cay tc-chinh-thuc" title="Phần mềm tự tính">Tự tính</span>',
    chung: '<span class="nhan-tin-cay tc-chung" title="Kiến thức phổ thông – thầy cô nên đối chiếu">Kiến thức chung</span>'
  };

  function thanhHang(hang, ten) {
    const vt = (hang - 1) / 33 * 100;
    return `<div class="thanh-hang" title="Hạng ${hang}/34"><div class="diem" style="left:${vt}%"></div></div>
      <div class="thanh-hang-nhan"><span>Lớn nhất (hạng 1)</span><span>${ten}</span><span>Nhỏ nhất (hạng 34)</span></div>`;
  }
  const an = html => `<span class="co-the-an">${html}</span>`;

  TT.tongQuat = function () {
    const tong = dl.tong;
    const soTP = dl.tinh.filter(t => t.loai === 'Thành phố');
    bang.innerHTML = `<div class="tt-tong-quat">
      <h2>🇻🇳 Việt Nam – 34 tỉnh, thành phố</h2>
      <p class="dong-tt">Từ ngày 01/7/2025, theo <b>Nghị quyết 202/2025/QH15</b>, cả nước có <b>34 đơn vị hành chính cấp tỉnh</b>: 23 địa phương hình thành sau sắp xếp và 11 địa phương không thực hiện sáp nhập. Chính quyền địa phương tổ chức theo mô hình <b>hai cấp</b> (cấp tỉnh và cấp xã).</p>
      <div class="luoi-so">
        <div class="o-so"><div class="nhan-so">Thành phố trực thuộc TW</div><div class="gia-tri">${soTP.length}</div></div>
        <div class="o-so"><div class="nhan-so">Tỉnh</div><div class="gia-tri">${34 - soTP.length}</div></div>
        <div class="o-so"><div class="nhan-so">Đơn vị cấp xã</div><div class="gia-tri">${dl.so(tong.tongXa)}</div></div>
        <div class="o-so"><div class="nhan-so">Xã / Phường / Đặc khu</div><div class="gia-tri">${dl.so(tong.soXa)} / ${dl.so(tong.soPhuong)} / ${dl.so(tong.soDacKhu)}</div></div>
        <div class="o-so"><div class="nhan-so">Tổng diện tích (34 địa phương)</div><div class="gia-tri">${dl.so(tong.dienTich, 2)} km²</div></div>
        <div class="o-so"><div class="nhan-so">Tổng quy mô dân số</div><div class="gia-tri">${dl.so(tong.danSo)} người</div></div>
      </div>
      <div class="tt-muc"><h3>🏙️ ${soTP.length} thành phố trực thuộc Trung ương</h3>
        <div class="ds-sap-nhap">${soTP.sort(dl.sapXepTen).map(t => `<span>${t.ten}</span>`).join('')}</div>
        <p class="ghi-chu">Đồng Nai (từ 30/4/2026), Quảng Ninh (từ 01/9/2026), Bắc Ninh (từ 20/9/2026) là các thành phố trực thuộc Trung ương được thành lập sau ngày 01/7/2025.</p>
      </div>
      <div class="tt-muc"><h3>📌 Ghi chú</h3>
        <ul class="ds-gach">
          <li><span style="color:var(--cam)">●</span> Chấm cam trên nút: địa phương hình thành sau sắp xếp. <span style="color:var(--la)">●</span> Chấm xanh: không sáp nhập cấp tỉnh.</li>
          <li>Tổng diện tích, dân số ở đây là tổng của 34 địa phương theo bộ số liệu đợt sắp xếp 2025, dùng để tính tỉ lệ.</li>
          <li>Bản đồ thể hiện Quần đảo Hoàng Sa (TP. Đà Nẵng) và Quần đảo Trường Sa (tỉnh Khánh Hòa).</li>
        </ul>
        <p class="ghi-chu">Bấm vào một tỉnh, thành trên bản đồ hoặc trong danh sách phía trên để xem chi tiết.</p>
      </div></div>`;
  };

  TT.tinh = function (ma) {
    const t = dl.theoMa.get(ma), d = VN.diaLi[ma] || {};
    const ten = anTen() ? '<span class="ten-an">' + t.tenDayDu + '</span>' : t.tenDayDu;
    const lanCan = dl.lanCan.get(ma).map(m => dl.theoMa.get(m));
    const coLop = t.loai === 'Thành phố' ? 'Thành phố trực thuộc Trung ương' : 'Tỉnh';
    const hinhThanh = t.daSapNhap
      ? `<p class="dong-tt">Hình thành từ ${t.sapNhap.length} tỉnh, thành phố trước sáp nhập:</p><div class="ds-sap-nhap">${t.sapNhap.map(s => `<span>${s}</span>`).join('')}</div>`
      : `<p class="dong-tt"><b>Không thực hiện sáp nhập cấp tỉnh.</b></p>`;
    const viTri = [
      `Thuộc vùng <b>${t.vung}</b> <span class="nhan-tin-cay tc-chinh-thuc" title="Nghị quyết 306/NQ-CP (2025)">NQ 306/NQ-CP</span>.`,
      `Tiếp giáp ${lanCan.length} tỉnh, thành phố: ${lanCan.map(u => `<button class="lien-ket" data-ma="${u.ma}">${anTen() ? '?' : u.ten}</button>`).join(', ')} ${NHAN.tinh}.`,
      d.quocGia && d.quocGia.length ? `Có đường biên giới đất liền với <b>${d.quocGia.join(', ')}</b>.` : 'Không có đường biên giới với nước ngoài.',
      d.giapBien ? '<b>Giáp biển.</b>' : '<b>Không giáp biển.</b>'
    ];
    bang.innerHTML = `
      <div class="tt-ten">${ten}</div>
      <div class="tt-loai">
        <span class="huy-hieu hh-xanh">${coLop}</span>
        <span class="huy-hieu ${t.daSapNhap ? 'hh-cam' : 'hh-la'}">${t.daSapNhap ? 'Hình thành sau sắp xếp 2025' : 'Không sáp nhập cấp tỉnh'}</span>
      </div>
      ${t.canCuLoai ? `<p class="ghi-chu">🏙️ ${t.canCuLoai}.</p>` : ''}
      <div class="tt-muc"><h3>🏛️ Tên gọi và hình thành</h3>
        ${an(hinhThanh)}
        <p class="dong-tt">${an(`<b>Trung tâm chính trị – hành chính:</b> đặt tại ${t.trungTam}`)} <span class="nhan-tin-cay tc-chinh-thuc" title="Nghị quyết 60-NQ/TW ngày 12/4/2025">NQ 60-NQ/TW</span></p>
        <p class="ghi-chu">Bản đồ chưa đánh dấu điểm trụ sở vì chưa có tọa độ được xác thực.</p>
      </div>
      <div class="tt-muc"><h3>📐 Diện tích tự nhiên</h3>
        <div class="so-lon">${an(`${dl.so(t.dienTich, 2)} <small>km²</small>`)}</div>
        <div class="luoi-so">
          <div class="o-so"><div class="nhan-so">Xếp hạng diện tích</div><div class="gia-tri">${an(`${t.hang_dienTich}/34`)}</div></div>
          <div class="o-so"><div class="nhan-so">Tỉ lệ so với cả nước</div><div class="gia-tri">${an(dl.phanTram(t.tiLeDT))}</div></div>
        </div>
        ${an(thanhHang(t.hang_dienTich, 'Hạng ' + t.hang_dienTich))}
        <p class="ghi-chu">Nguồn: ${NHAN[t.nguonSo]} · Thứ hạng, tỉ lệ: ${NHAN.tinh}</p>
      </div>
      <div class="tt-muc"><h3>👥 Dân số</h3>
        <div class="so-lon">${an(`${dl.so(t.danSo)} <small>người</small>`)}</div>
        <div class="luoi-so">
          <div class="o-so"><div class="nhan-so">Xếp hạng dân số</div><div class="gia-tri">${an(`${t.hang_danSo}/34`)}</div></div>
          <div class="o-so"><div class="nhan-so">Tỉ lệ so với cả nước</div><div class="gia-tri">${an(dl.phanTram(t.tiLeDS))}</div></div>
          <div class="o-so"><div class="nhan-so">Mật độ dân số</div><div class="gia-tri">${an(`${dl.so(t.matDo)} người/km²`)}</div></div>
          <div class="o-so"><div class="nhan-so">Xếp hạng mật độ</div><div class="gia-tri">${an(`${t.hang_matDo}/34`)}</div></div>
        </div>
        ${an(thanhHang(t.hang_danSo, 'Hạng ' + t.hang_danSo))}
        <p class="ghi-chu">Quy mô dân số: ${NHAN[t.nguonSo]} · Mật độ = dân số ÷ diện tích ${NHAN.tinh}</p>
      </div>
      <div class="tt-muc"><h3>🏘️ Đơn vị hành chính trực thuộc</h3>
        <div class="so-lon">${an(`${t.tongXa} <small>đơn vị hành chính cấp xã</small>`)}</div>
        <div class="luoi-so">
          <div class="o-so"><div class="nhan-so">Số xã</div><div class="gia-tri">${an(t.soXa)}</div></div>
          <div class="o-so"><div class="nhan-so">Số phường</div><div class="gia-tri">${an(t.soPhuong)}</div></div>
          <div class="o-so"><div class="nhan-so">Số đặc khu</div><div class="gia-tri">${an(t.soDacKhu)}</div></div>
          <div class="o-so"><div class="nhan-so">Kiểm tra tổng</div><div class="gia-tri">${t.soXa + t.soPhuong + t.soDacKhu === t.tongCapXa ? '✅ khớp' : '❌ lệch'}</div></div>
        </div>
        <p style="margin:10px 0 0"><button class="nut nut-nhan" id="nut-ds-xa">📋 Xem danh sách đơn vị hành chính</button></p>
        <p class="ghi-chu">Mô hình chính quyền địa phương hai cấp: không còn cấp huyện. Cập nhật đến NQ 388/NQ-UBTVQH16 (20/9/2026).</p>
      </div>
      <div class="tt-muc"><h3>🧭 Vị trí địa lí</h3>
        <ul class="ds-gach">${viTri.map(v => `<li>${v}</li>`).join('')}</ul>
      </div>
      <div class="tt-muc"><h3>⛰️ Địa hình nổi bật ${NHAN.chung}</h3><p class="dong-tt">${d.diaHinh || '—'}</p></div>
      <div class="tt-muc"><h3>🏭 Thế mạnh kinh tế tiêu biểu ${NHAN.chung}</h3><ul class="ds-gach">${(d.theManh || []).map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="tt-muc"><h3>📸 Địa danh, danh lam thắng cảnh ${NHAN.chung}</h3><ul class="ds-gach">${(d.diaDanh || []).map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    bang.querySelectorAll('.lien-ket[data-ma]').forEach(b => b.addEventListener('click', () => VN.app.chonTinh(b.dataset.ma)));
    bang.querySelector('#nut-ds-xa').addEventListener('click', () => TT.danhSachXa(ma));
    bang.querySelectorAll('.co-the-an').forEach(el => el.addEventListener('click', () => el.classList.add('da-hien')));
    bang.scrollTop = 0;
  };

  // ---------------- danh sách đơn vị cấp xã ----------------
  TT.danhSachXa = function (ma) {
    const t = dl.theoMa.get(ma);
    const ds = (dl.xaTheoTinh.get(ma) || []).slice().sort((a, b) => a.ten.localeCompare(b.ten, 'vi'));
    const noi = document.getElementById('hop-thoai-noi-dung');
    noi.innerHTML = `<h2 style="color:var(--xanh-dam)">Danh sách đơn vị hành chính cấp xã – ${anTen() ? '?' : t.tenDayDu}</h2>
      <p class="ghi-chu">${t.tongXa} đơn vị: ${t.soXa} xã, ${t.soPhuong} phường, ${t.soDacKhu} đặc khu. Diện tích, dân số cấp xã theo các nghị quyết sắp xếp đơn vị hành chính cấp xã năm 2025 của Ủy ban Thường vụ Quốc hội.</p>
      <div class="thanh-loc" style="margin-top:8px">
        <label class="mo-rong">Tìm theo tên <input id="tim-xa" type="search" placeholder="Gõ tên xã, phường, đặc khu…"></label>
        <label>Loại <select id="loc-loai-xa"><option value="">Tất cả</option><option value="X">Xã</option><option value="P">Phường</option><option value="D">Đặc khu</option></select></label>
        ${t.daSapNhap ? `<label>Tỉnh cũ <select id="loc-tinh-cu"><option value="">Tất cả</option>${t.sapNhap.map(s => `<option>${s}</option>`).join('')}</select></label>` : ''}
        <button class="nut" id="tai-csv-xa">⬇ Tải CSV</button>
      </div>
      <div class="cuon" style="max-height:60vh"><table class="bang" id="bang-xa"></table></div>`;
    const ve = () => {
      const q = dl.boDau(document.getElementById('tim-xa').value), l = document.getElementById('loc-loai-xa').value;
      const tc = document.getElementById('loc-tinh-cu'); const c = tc ? tc.value : '';
      const loc = ds.filter(x => (!q || dl.boDau(x.ten).includes(q)) && (!l || x.loai === l) && (!c || x.tinhCu === c));
      document.getElementById('bang-xa').innerHTML = `<thead><tr><th>STT</th><th>Tên đơn vị</th><th>Loại</th><th class="so">Diện tích (km²)</th><th class="so">Dân số (người)</th>${t.daSapNhap ? '<th>Tỉnh, thành cũ</th>' : ''}<th>Căn cứ</th></tr></thead><tbody>` +
        loc.map((x, i) => `<tr><td>${i + 1}</td><td><b>${x.ten}</b></td><td>${dl.LOAI_XA[x.loai]}</td><td class="so">${x.dienTich != null ? dl.so(x.dienTich, 2) : '—'}</td><td class="so">${x.danSo != null ? dl.so(x.danSo) : '—'}</td>${t.daSapNhap ? `<td>${x.tinhCu}</td>` : ''}<td>${x.nghiQuyet}</td></tr>`).join('') +
        (loc.length ? '' : '<tr><td colspan="7">Không tìm thấy.</td></tr>') + '</tbody>';
      return loc;
    };
    ['tim-xa', 'loc-loai-xa', 'loc-tinh-cu'].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener('input', ve); });
    document.getElementById('tai-csv-xa').addEventListener('click', () => {
      const loc = ve();
      const csv = '\ufeffMã,Tên,Loại,Diện tích (km²),Dân số (người),Tỉnh cũ,Căn cứ\n' + loc.map(x => [x.ma, x.ten, dl.LOAI_XA[x.loai], x.dienTich ?? '', x.danSo ?? '', x.tinhCu, x.nghiQuyet].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'don-vi-cap-xa-' + dl.boDau(t.ten).replace(/\s+/g, '-') + '.csv'; a.click();
    });
    ve();
    VN.app.moHopThoai();
    setTimeout(() => document.getElementById('tim-xa').focus(), 50);
  };

  // ---------------- in / lưu PDF ----------------
  TT.inPDF = function () {
    const st = VN.banDo.trangThai, vung = document.getElementById('vung-in');
    const svgChuoi = VN.banDo.svgChuoi();
    let noiDung;
    if (st.kieu === 'tinh') {
      const t = dl.theoMa.get(st.ma), d = VN.diaLi[st.ma] || {};
      const r = [['Tên chính thức', t.tenDayDu], ['Loại đơn vị', t.loai === 'Thành phố' ? 'Thành phố trực thuộc Trung ương' : 'Tỉnh'],
        ['Hình thành từ', t.daSapNhap ? t.sapNhap.join(', ') : 'Không thực hiện sáp nhập cấp tỉnh'], ['Trung tâm chính trị – hành chính', 'Đặt tại ' + t.trungTam],
        ['Diện tích tự nhiên', `${dl.so(t.dienTich, 2)} km² – hạng ${t.hang_dienTich}/34 – ${dl.phanTram(t.tiLeDT)} cả nước`],
        ['Quy mô dân số', `${dl.so(t.danSo)} người – hạng ${t.hang_danSo}/34 – ${dl.phanTram(t.tiLeDS)} cả nước`],
        ['Mật độ dân số', `${dl.so(t.matDo)} người/km² – hạng ${t.hang_matDo}/34`],
        ['Đơn vị hành chính cấp xã', `${t.tongXa} (${t.soXa} xã, ${t.soPhuong} phường, ${t.soDacKhu} đặc khu)`],
        ['Vùng', t.vung], ['Tiếp giáp', dl.lanCan.get(t.ma).map(m => dl.theoMa.get(m).ten).join(', ')],
        ['Biên giới', d.quocGia && d.quocGia.length ? d.quocGia.join(', ') : 'Không'], ['Giáp biển', d.giapBien ? 'Có' : 'Không'],
        ['Địa hình', d.diaHinh || ''], ['Thế mạnh kinh tế', (d.theManh || []).join('; ')], ['Địa danh nổi tiếng', (d.diaDanh || []).join('; ')]];
      noiDung = `<h2>${t.tenDayDu.toUpperCase()}</h2><table>${r.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`;
    } else {
      noiDung = `<h2>VIỆT NAM – 34 TỈNH, THÀNH PHỐ</h2><table><tr><th>STT</th><th>Tỉnh, thành phố</th><th>Diện tích (km²)</th><th>Dân số</th><th>Mật độ</th><th>Cấp xã</th></tr>${dl.tinhTheoTen.map((t, i) => `<tr><td>${i + 1}</td><td>${t.tenDayDu}</td><td>${dl.so(t.dienTich, 2)}</td><td>${dl.so(t.danSo)}</td><td>${dl.so(t.matDo)}</td><td>${t.tongXa}</td></tr>`).join('')}</table>`;
    }
    vung.innerHTML = `<div style="font-family:Arial,sans-serif">${svgChuoi}${noiDung}
      <p style="font-size:9pt">Nguồn: Nghị quyết 202/2025/QH15; các nghị quyết của UBTVQH về sắp xếp ĐVHC cấp xã (2025–2026); ranh giới từ Bản đồ tham khảo ĐVHC (sapnhap.bando.com.vn). Số liệu cập nhật 20/12/2026.</p>
      <p style="font-size:9pt;text-align:center">ĐỊA LÝ QUANH TA – KHÁM PHÁ THẾ GIỚI TỪ NHỮNG ĐIỀU GẦN GŨI</p></div>`;
    setTimeout(() => window.print(), 100);
  };
})();
