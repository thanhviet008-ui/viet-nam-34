/* Vẽ bản đồ: toàn quốc (4 lớp chuyên đề) và từng tỉnh (3 chế độ), phóng to/thu nhỏ, kéo thả,
   bản đồ nhỏ định vị, chú giải, hướng Bắc, thước tỉ lệ, xuất PNG/SVG. */
(function () {
  const VN = window.VN34, dl = VN.dl;
  const BD = VN.banDo = {};
  const svg = d3.select('#svg-ban-do');
  const khung = document.getElementById('ban-do');
  const goiY = document.getElementById('o-goi-y');
  let W = 800, H = 600, proj, path, zoom, kHienTai = 1;
  const trangThai = BD.trangThai = { kieu: 'qg', lop: 'hanhChinh', ma: null, cheDo: 1, ten: true, ranhCu: false, ranhMoi: true, topoXa: null };

  const MAU_LOAI_XA = { X: '#cfe8c4', P: '#f8cfa6', D: '#b5d6f2' };
  const MAU_TINH_CU = ['#f4a261', '#8ecae6', '#90be6d', '#cdb4db', '#f28482', '#ffd166'];
  const MAU_HINH = '#dd9b73';
  const THANG = {
    danSo: { ten: 'Quy mô dân số (người)', mau: d3.interpolateBlues },
    dienTich: { ten: 'Diện tích tự nhiên (km²)', mau: d3.interpolateGreens },
    matDo: { ten: 'Mật độ dân số (người/km²)', mau: d3.interpolateOranges }
  };

  // ---------------- khung SVG ----------------
  const gNen = svg.append('g').attr('class', 'g-nen');
  const gZoom = svg.append('g').attr('class', 'g-zoom');
  const gPhu = svg.append('g').attr('class', 'g-phu');
  zoom = d3.zoom().scaleExtent([0.8, 60]).on('zoom', e => {
    gZoom.attr('transform', e.transform);
    kHienTai = e.transform.k;
    gZoom.selectAll('text.nhan, text.nhan-dao').style('font-size', function () { return (+this.dataset.co || 11) / Math.sqrt(kHienTai) + 'px'; })
      .style('stroke-width', 3 / kHienTai + 'px');
    gZoom.selectAll('text.nhan-bien, text.nhan-nuoc').style('font-size', function () { return (+this.dataset.co || 14) / kHienTai + 'px'; });
    anNhanNho();
    capNhatThuoc();
  });
  function anNhanNho() { // chỉ hiện tên xã khi hình đủ lớn để không chồng chữ; phóng to sẽ hiện thêm
    const k2 = kHienTai * kHienTai;
    gZoom.selectAll('text.nhan-xa').style('display', function () { return +this.dataset.dt * k2 > 1400 ? null : 'none'; });
  }
  svg.call(zoom).on('dblclick.zoom', null);
  d3.select('#zoom-vao').on('click', () => svg.transition().duration(300).call(zoom.scaleBy, 1.6));
  d3.select('#zoom-ra').on('click', () => svg.transition().duration(300).call(zoom.scaleBy, 1 / 1.6));
  d3.select('#zoom-lai').on('click', () => svg.transition().duration(400).call(zoom.transform, d3.zoomIdentity));

  function kichThuoc() { W = khung.clientWidth || 800; H = khung.clientHeight || 600; svg.attr('viewBox', `0 0 ${W} ${H}`); }

  // ---------------- gợi ý (tooltip) ----------------
  BD.hienGoiY = (e, html) => { goiY.innerHTML = html; goiY.hidden = false; diChuyenGoiY(e); };
  function diChuyenGoiY(e) {
    const x = e.clientX + 14, y = e.clientY + 14, r = goiY.getBoundingClientRect();
    goiY.style.left = Math.min(x, innerWidth - r.width - 8) + 'px';
    goiY.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
  }
  BD.anGoiY = () => { goiY.hidden = true; };
  const anTen = () => document.body.classList.contains('an-ten');

  // ---------------- tiện ích hình học ----------------
  function tamNhan(f, p) { // tâm của mảnh lớn nhất (để nhãn nằm trên đất liền)
    const g = f.geometry; if (!g) return [0, 0];
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    let best = null, bA = -1;
    polys.forEach(c => { const ff = { type: 'Polygon', coordinates: c }; const a = d3.geoArea(ff); if (a > bA) { bA = a; best = ff; } });
    const pp = d3.geoPath(p);
    let c = pp.centroid(best);
    // nếu tâm rơi ra ngoài (hình lõm), lấy điểm giữa của dải ngang qua tâm
    if (!d3.geoContains(best, p.invert(c))) {
      const b = pp.bounds(best); let tot = null;
      for (let t = 0.5, i = 0; i < 9 && !tot; i++, t = 0.5 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.08) {
        const y = b[0][1] + (b[1][1] - b[0][1]) * t; const xs = [];
        for (let x = b[0][0]; x <= b[1][0]; x += (b[1][0] - b[0][0]) / 60) if (d3.geoContains(best, p.invert([x, y]))) xs.push(x);
        if (xs.length) tot = [(xs[0] + xs[xs.length - 1]) / 2, y];
      }
      if (tot) c = tot;
    }
    return c;
  }
  BD.tamNhan = tamNhan;

  // ---------------- hướng Bắc + thước tỉ lệ ----------------
  function vePhu() {
    gPhu.selectAll('*').remove();
    const b = gPhu.append('g').attr('class', 'huong-bac').attr('transform', `translate(${W - 34},${trangThai.kieu === 'tinh' ? 205 : 64})`);
    b.append('circle').attr('r', 17).attr('fill', 'var(--be-mat)').attr('stroke', 'var(--vien)');
    b.append('path').attr('d', 'M0,-13 L6,6 L0,2 L-6,6 Z').attr('fill', '#c0392b');
    b.append('text').attr('y', -19).attr('text-anchor', 'middle').attr('font-size', 12).attr('font-weight', 800).attr('fill', 'var(--chu)').text('B');
    gPhu.append('g').attr('class', 'thuoc-ti-le').attr('transform', `translate(${W - 190},${H - 34})`);
    capNhatThuoc();
  }
  function capNhatThuoc() {
    const g = gPhu.select('.thuoc-ti-le'); if (g.empty() || !proj) return;
    const t = d3.zoomTransform(svg.node());
    const cx = W / 2, cy = H / 2;
    const a = proj.invert(t.invert([cx - 50, cy])), b = proj.invert(t.invert([cx + 50, cy]));
    if (!a || !b) return;
    const kmPer100 = d3.geoDistance(a, b) * 6371;
    const muc = [0.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
    let km = muc[0]; for (const m of muc) if (m / kmPer100 * 100 <= 150) km = m;
    const px = km / kmPer100 * 100;
    g.selectAll('*').remove();
    g.append('rect').attr('x', -8).attr('y', -18).attr('width', px + 52).attr('height', 30).attr('rx', 6).attr('fill', 'var(--be-mat)').attr('opacity', .85);
    [0, 1].forEach(i => g.append('rect').attr('x', i * px / 2).attr('y', 0).attr('width', px / 2).attr('height', 6).attr('fill', i ? 'var(--be-mat)' : 'var(--chu)').attr('stroke', 'var(--chu)').attr('stroke-width', 1));
    g.append('text').attr('x', 0).attr('y', -5).attr('font-size', 10).attr('fill', 'var(--chu)').text('0');
    g.append('text').attr('x', px).attr('y', -5).attr('font-size', 10).attr('text-anchor', 'middle').attr('fill', 'var(--chu)').text(dl.so(km, km < 1 ? 1 : 0));
    g.append('text').attr('x', px + 8).attr('y', 7).attr('font-size', 10).attr('fill', 'var(--chu)').text('km');
  }

  // ---------------- chú giải ----------------
  function chuGiai(html) { document.getElementById('chu-giai').innerHTML = html || ''; }
  const oMau = (mau, ten, vien) => `<div class="dong"><span class="o-mau" style="background:${mau};${vien ? 'border:2px ' + vien : ''}"></span>${ten}</div>`;

  function thangMau(lop) {
    const ts = THANG[lop]; const vals = dl.tinh.map(t => t[lop]);
    const nguong = d3.quantile(vals.slice().sort(d3.ascending), 1 / 6) != null ? [1, 2, 3, 4, 5].map(i => d3.quantile(vals.slice().sort(d3.ascending), i / 6)) : [];
    const mau = [0, 1, 2, 3, 4, 5].map(i => ts.mau(0.18 + i * 0.15));
    const sc = d3.scaleThreshold().domain(nguong).range(mau);
    return { sc, nguong, mau, ts };
  }

  // ================= BẢN ĐỒ TOÀN QUỐC =================
  BD.veToanQuoc = function (lop) {
    trangThai.kieu = 'qg'; trangThai.ma = null; if (lop) trangThai.lop = lop;
    kichThuoc(); BD.anGoiY();
    document.getElementById('ban-do-nho').hidden = true;
    document.getElementById('chu-giai-noi').hidden = true;
    const fc = { type: 'FeatureCollection', features: dl.tinhGeo };
    proj = d3.geoMercator().fitExtent([[18, 18], [W - 18, H - 18]], fc);
    path = d3.geoPath(proj);
    gZoom.selectAll('*').remove(); gNen.selectAll('*').remove();
    svg.call(zoom.transform, d3.zoomIdentity);

    // nhãn nước láng giềng, biển (chỉ là nhãn, không vẽ ranh giới nước ngoài)
    const nhanNen = gZoom.append('g');
    [['TRUNG QUỐC', [104.25, 23.25]], ['LÀO', [103.3, 18.9]], ['CAMPUCHIA', [104.9, 12.7]]].forEach(([t, c]) => {
      const p = proj(c); nhanNen.append('text').attr('class', 'nhan-nuoc').attr('data-co', 13).attr('x', p[0]).attr('y', p[1]).text(t);
    });
    [['BIỂN ĐÔNG', [113.4, 13.6], 17], ['Vịnh Bắc Bộ', [107.75, 20.05], 12], ['Vịnh Thái Lan', [102.75, 9.75], 12]].forEach(([t, c, co]) => {
      const p = proj(c); nhanNen.append('text').attr('class', 'nhan-bien').attr('data-co', co).style('font-size', co + 'px').attr('x', p[0]).attr('y', p[1]).text(t);
    });

    const { sc, nguong, mau, ts } = trangThai.lop === 'hanhChinh' ? {} : thangMau(trangThai.lop);
    gZoom.append('g').selectAll('path').data(dl.tinhGeo).join('path')
      .attr('class', d => 'vung-tinh' + (d.properties.ma === BD.dangChon ? ' duoc-chon' : ''))
      .attr('d', path)
      .attr('fill', d => { const t = dl.theoMa.get(d.properties.ma); return trangThai.lop === 'hanhChinh' ? dl.mauTinh.get(t.ma) : sc(t[trangThai.lop]); })
      .on('mousemove', (e, d) => {
        const t = dl.theoMa.get(d.properties.ma);
        BD.hienGoiY(e, anTen() ? '<b>?</b>' : `<b>${t.tenDayDu}</b><br>Diện tích: ${dl.so(t.dienTich, 2)} km²<br>Dân số: ${dl.so(t.danSo)} người<br>Mật độ: ${dl.so(t.matDo)} người/km²`);
      })
      .on('mouseleave', BD.anGoiY)
      .on('click', (e, d) => { BD.anGoiY(); VN.app.chonTinh(d.properties.ma); });

    gZoom.append('path').attr('class', 'vien-cu').attr('d', path(topojson.mesh(dl.topoQG, dl.topoQG.objects.tinhCu, (a, b) => a !== b && a.properties.tinhCu !== b.properties.tinhCu)))
      .style('display', trangThai.ranhCu ? null : 'none');
    gZoom.append('path').attr('class', 'vien-moi').style('stroke-width', '1.1px').attr('d', path(topojson.mesh(dl.topoQG, dl.topoQG.objects.tinh, (a, b) => a !== b)))
      .style('display', trangThai.ranhMoi ? null : 'none');

    // quần đảo
    [['QĐ. Hoàng Sa', '(TP. Đà Nẵng)', [111.95, 17.55]], ['QĐ. Trường Sa', '(tỉnh Khánh Hòa)', [114.4, 12.05]]].forEach(([a, b, c]) => {
      const p = proj(c);
      gZoom.append('text').attr('class', 'nhan-dao').attr('data-co', 11).attr('x', p[0]).attr('y', p[1]).text(a);
      gZoom.append('text').attr('class', 'nhan-dao').attr('data-co', 10).attr('x', p[0]).attr('y', p[1] + 12).text(b);
    });

    const gNhan = gZoom.append('g').attr('class', 'lop-nhan').style('display', trangThai.ten ? null : 'none');
    dl.tinhGeo.forEach(f => {
      const t = dl.theoMa.get(f.properties.ma), c = tamNhan(f, proj), co = t.dienTich < 5000 ? 8.5 : 10.5;
      gNhan.append('text').attr('class', 'nhan').attr('data-co', co).style('font-size', co + 'px').attr('x', c[0]).attr('y', c[1] + 3).text(t.ten);
    });

    if (trangThai.lop === 'hanhChinh') {
      chuGiai('<h4>Bản đồ hành chính – 34 tỉnh, thành phố</h4>' +
        oMau('transparent', '<b>━</b> Ranh giới tỉnh, thành hiện nay', '') +
        (trangThai.ranhCu ? oMau('transparent', '<span style="color:#6b2fa0">┅</span> Ranh giới tỉnh, thành cũ (trước 01/7/2025)') : '') +
        '<div class="dong">Màu chỉ để phân biệt các địa phương kề nhau.</div><div class="dong">Bấm vào một tỉnh, thành để xem chi tiết.</div>');
    } else {
      const ds = [`dưới ${dl.so(nguong[0])}`].concat(nguong.slice(0, -1).map((v, i) => `${dl.so(v)} – ${dl.so(nguong[i + 1])}`)).concat([`từ ${dl.so(nguong[nguong.length - 1])} trở lên`]);
      chuGiai(`<h4>${ts.ten}</h4>` + ds.map((t, i) => oMau(mau[i], t)).join('') + '<div class="dong" style="font-size:.72rem;color:var(--chu-mo)">Chia 6 nhóm, mỗi nhóm khoảng 1/6 số địa phương.</div>');
    }
    vePhu();
    document.getElementById('svg-ban-do').setAttribute('aria-label', 'Bản đồ hành chính Việt Nam 34 tỉnh, thành phố');
  };

  // ================= BẢN ĐỒ TỪNG TỈNH =================
  BD.veTinh = async function (ma, cheDo) {
    trangThai.kieu = 'tinh'; trangThai.ma = ma; if (cheDo) trangThai.cheDo = cheDo;
    const t = dl.theoMa.get(ma);
    const dangTai = document.getElementById('dang-tai');
    dangTai.hidden = false;
    let topo;
    try { topo = await dl.taiXa(ma); }
    catch (err) { dangTai.textContent = 'Không tải được bản đồ cấp xã: ' + err.message; return; }
    dangTai.hidden = true;
    if (trangThai.ma !== ma) return; // người dùng đã chọn tỉnh khác
    trangThai.topoXa = topo;
    kichThuoc(); BD.anGoiY();
    const obj = topo.objects.xa || topo.objects[Object.keys(topo.objects)[0]];
    const feats = topojson.feature(topo, obj).features;
    feats.forEach(f => { f.properties.ma = f.id || f.properties.ma; f.properties.x = dl.xaTheoMa.get(f.properties.ma); });
    const dat = feats.filter(f => !dl.DAO_XA[f.properties.ma]);
    const xa = feats.filter(f => dl.DAO_XA[f.properties.ma]);
    proj = d3.geoMercator().fitExtent([[30, 30], [W - (xa.length ? 190 : 150), H - 40]], { type: 'FeatureCollection', features: dat });
    path = d3.geoPath(proj);
    gZoom.selectAll('*').remove(); gNen.selectAll('*').remove();
    svg.interrupt().call(zoom.transform, d3.zoomIdentity);
    const vien = topojson.merge(topo, obj.geometries);
    const cd = trangThai.cheDo;
    const gVe = gZoom.append('g').attr('class', 'lop-ve').style('opacity', 0);

    let nhom = null, mauCu = null;
    if (cd === 1) {
      gVe.append('path').attr('d', path(vien)).attr('fill', MAU_HINH).attr('stroke', '#a85a2e').attr('stroke-width', 1).style('vector-effect', 'non-scaling-stroke');
    } else if (cd === 2) {
      gVe.selectAll('path').data(feats).join('path').attr('class', 'vung-xa').attr('d', path)
        .attr('fill', d => d.properties.x ? MAU_LOAI_XA[d.properties.x.loai] : '#ddd')
        .on('mousemove', (e, d) => BD.hienGoiY(e, moTaXa(d.properties.x)))
        .on('mouseleave', BD.anGoiY)
        .on('click', (e, d) => { e.stopPropagation(); theXa(d.properties.x); gVe.selectAll('.vung-xa').attr('stroke', null).attr('stroke-width', null); d3.select(e.currentTarget).raise().attr('stroke', '#c0392b').attr('stroke-width', 2.5); });
    } else {
      nhom = d3.group(obj.geometries, g => (dl.xaTheoMa.get(g.id) || {}).tinhCu);
      const ten = [...nhom.keys()];
      const thuTu = t.sapNhap.length ? t.sapNhap.filter(x => ten.includes(x)).concat(ten.filter(x => !t.sapNhap.includes(x))) : ten;
      mauCu = new Map(thuTu.map((k, i) => [k, MAU_TINH_CU[i % MAU_TINH_CU.length]]));
      thuTu.forEach(k => {
        gVe.append('path').attr('class', 'vung-xa').attr('d', path(topojson.merge(topo, nhom.get(k)))).attr('fill', mauCu.get(k)).style('stroke', 'none')
          .on('mousemove', e => { const ds = nhom.get(k); BD.hienGoiY(e, anTen() ? `<b>?</b>` : `<b>Tỉnh, thành cũ: ${k}</b><br>${ds.length} xã, phường, đặc khu hiện nay`); })
          .on('mouseleave', BD.anGoiY);
      });
      // nhãn tỉnh cũ
      thuTu.forEach(k => {
        const m = topojson.merge(topo, nhom.get(k).filter(g => !dl.DAO_XA[g.id]));
        if (!m.coordinates.length) return;
        const c = tamNhan({ geometry: m }, proj);
        gVe.append('text').attr('class', 'nhan nhan-cu').attr('data-co', 16).style('font-size', '16px').attr('x', c[0]).attr('y', c[1]).text(k + ' (cũ)');
      });
    }
    // ranh giới
    const ranhCu = topojson.mesh(topo, obj, (a, b) => a !== b && (dl.xaTheoMa.get(a.id) || {}).tinhCu !== (dl.xaTheoMa.get(b.id) || {}).tinhCu);
    gVe.append('path').attr('class', 'vien-cu').attr('d', path(ranhCu)).style('display', trangThai.ranhCu || cd === 3 ? null : 'none');
    gVe.append('path').attr('class', 'vien-moi').attr('d', path(vien)).style('display', trangThai.ranhMoi ? null : 'none');

    // nhãn
    const gNhan = gVe.append('g').attr('class', 'lop-nhan').style('display', trangThai.ten ? null : 'none');
    if (cd === 2) {
      dat.forEach(f => {
        const c = tamNhan(f, proj), x = f.properties.x;
        gNhan.append('text').attr('class', 'nhan nhan-xa').attr('data-co', 9).attr('data-dt', path.area(f)).style('font-size', '9px').attr('x', c[0]).attr('y', c[1] + 3).text(x ? x.ten : '');
      });
    }
    if (cd === 1) {
      const c = tamNhan({ geometry: topojson.merge(topo, obj.geometries.filter(g => !dl.DAO_XA[g.id])) }, proj);
      gNhan.append('text').attr('class', 'nhan nhan-lon').attr('data-co', 24).style('font-size', '24px').attr('x', c[0]).attr('y', c[1]).text(t.ten.toUpperCase());
    }
    anNhanNho();
    gVe.transition().duration(450).style('opacity', 1);

    // khung phụ cho đảo, quần đảo ở xa
    vePhu();
    xa.forEach((f, i) => {
      const w = 150, h = 120, x0 = W - w - 14, y0 = 240 + i * (h + 12);
      const g = gPhu.append('g').attr('class', 'khung-dao').attr('transform', `translate(${x0},${y0})`);
      g.append('rect').attr('width', w).attr('height', h).attr('rx', 6).attr('fill', 'var(--bien)').attr('stroke', 'var(--chu-phu)').attr('stroke-width', 1);
      const p2 = d3.geoMercator().fitExtent([[10, 10], [w - 10, h - 26]], f);
      const fill = cd === 1 ? MAU_HINH : cd === 2 ? MAU_LOAI_XA.D : mauCu.get(f.properties.x.tinhCu);
      g.append('path').attr('d', d3.geoPath(p2)(f)).attr('fill', fill).attr('stroke', '#7a2b00').attr('stroke-width', .6)
        .on('mousemove', e => BD.hienGoiY(e, moTaXa(f.properties.x))).on('mouseleave', BD.anGoiY);
      g.append('text').attr('x', w / 2).attr('y', h - 8).attr('text-anchor', 'middle').attr('font-size', 11).attr('font-weight', 700).attr('fill', '#b3261e').text(dl.DAO_XA[f.properties.ma]);
    });

    // chú giải
    const dsCG = ['<h4>' + (anTen() ? 'Địa phương ?' : t.tenDayDu) + '</h4>'];
    if (cd === 1) dsCG.push(oMau(MAU_HINH, 'Lãnh thổ ' + (t.loai === 'Tỉnh' ? 'tỉnh' : 'thành phố')));
    if (cd === 2) dsCG.push(oMau(MAU_LOAI_XA.X, `Xã (${t.soXa})`), oMau(MAU_LOAI_XA.P, `Phường (${t.soPhuong})`), oMau(MAU_LOAI_XA.D, `Đặc khu (${t.soDacKhu})`), '<div class="dong">Rê chuột / chạm vào xã để xem tên, diện tích, dân số.</div>');
    if (cd === 3) {
      dsCG.push(...[...mauCu].map(([k, m]) => oMau(m, anTen() ? '?' : (k + ' (cũ)'))));
      if (!t.daSapNhap) dsCG.push('<div class="dong"><b>Không thực hiện sáp nhập cấp tỉnh.</b></div>');
    }
    if (trangThai.ranhMoi) dsCG.push('<div class="dong"><span style="color:#7a2b00;font-weight:900">━</span> Ranh giới ' + (t.loai === 'Tỉnh' ? 'tỉnh' : 'thành phố') + ' hiện nay</div>');
    if (trangThai.ranhCu || cd === 3) dsCG.push('<div class="dong"><span style="color:#6b2fa0;font-weight:900">┅</span> Ranh giới tỉnh, thành cũ</div>');
    chuGiai(dsCG.join(''));
    veBanDoNho(ma);
    document.getElementById('svg-ban-do').setAttribute('aria-label', 'Bản đồ ' + t.tenDayDu);
  };

  function moTaXa(x) {
    if (!x) return '';
    if (anTen()) return '<b>?</b>';
    return `<b>${dl.LOAI_XA[x.loai]} ${x.ten}</b><br>Diện tích: ${x.dienTich != null ? dl.so(x.dienTich, 2) + ' km²' : 'chưa có số liệu'}<br>Dân số: ${x.danSo != null ? dl.so(x.danSo) + ' người' : 'chưa có số liệu'}<br>Thuộc tỉnh, thành cũ: ${x.tinhCu}`;
  }
  function theXa(x) {
    const o = document.getElementById('chu-giai-noi');
    if (!x) { o.hidden = true; return; }
    o.innerHTML = moTaXa(x) + `<br><span class="ghi-chu">Căn cứ: ${x.nghiQuyet}</span>`;
    o.hidden = false;
  }
  svg.on('click.an', () => { if (trangThai.kieu === 'tinh') document.getElementById('chu-giai-noi').hidden = true; });

  function veBanDoNho(ma) {
    const o = document.getElementById('ban-do-nho'); o.hidden = false;
    const s = d3.select(o).select('svg'); s.selectAll('*').remove();
    const w = o.clientWidth || 120, h = o.clientHeight || 170;
    s.attr('viewBox', `0 0 ${w} ${h}`);
    const dat = dl.tinhGeo; // vừa khung đất liền và biển đảo
    const p = d3.geoMercator().fitExtent([[4, 4], [w - 4, h - 4]], { type: 'FeatureCollection', features: dat });
    s.append('rect').attr('width', w).attr('height', h).attr('fill', 'var(--bien)');
    s.append('g').selectAll('path').data(dat).join('path').attr('d', d3.geoPath(p))
      .attr('fill', d => d.properties.ma === ma ? '#d35400' : '#c9d6c2').attr('stroke', '#fff').attr('stroke-width', .3);
  }

  // ---------------- bật / tắt ----------------
  BD.batTat = function () {
    gZoom.selectAll('.lop-nhan').style('display', trangThai.ten ? null : 'none');
    gZoom.selectAll('.vien-moi').style('display', trangThai.ranhMoi ? null : 'none');
    gZoom.selectAll('.vien-cu').style('display', trangThai.ranhCu || (trangThai.kieu === 'tinh' && trangThai.cheDo === 3) ? null : 'none');
  };
  BD.veLai = () => trangThai.kieu === 'qg' ? BD.veToanQuoc() : BD.veTinh(trangThai.ma);
  BD.danhDau = ma => { BD.dangChon = ma; gZoom.selectAll('.vung-tinh').classed('duoc-chon', d => d && d.properties.ma === ma); };

  let hen; window.addEventListener('resize', () => { clearTimeout(hen); hen = setTimeout(() => { if (document.getElementById('trang-kham-pha').classList.contains('dang-hien')) BD.veLai(); }, 250); });

  // ================= XUẤT ẢNH =================
  const THUOC_TINH = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity', 'font-size', 'font-weight', 'font-style', 'font-family', 'paint-order', 'text-anchor', 'letter-spacing', 'display', 'stroke-linejoin', 'fill-opacity'];
  function taoSVGXuat(tieuDe) {
    const goc = document.getElementById('svg-ban-do');
    const ban = goc.cloneNode(true);
    const ds1 = goc.querySelectorAll('*'), ds2 = ban.querySelectorAll('*');
    ds1.forEach((el, i) => {
      const cs = getComputedStyle(el), dich = ds2[i];
      THUOC_TINH.forEach(k => { const v = cs.getPropertyValue(k); if (v) dich.style.setProperty(k, v); });
      dich.removeAttribute('class');
      if (cs.display === 'none') dich.remove();
    });
    const cs = getComputedStyle(document.body);
    ban.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    ban.setAttribute('width', W); ban.setAttribute('height', H + 60);
    ban.setAttribute('viewBox', `0 -40 ${W} ${H + 60}`);
    ban.style.background = cs.getPropertyValue('--bien');
    const ns = 'http://www.w3.org/2000/svg';
    const nen = document.createElementNS(ns, 'rect');
    Object.entries({ x: 0, y: -40, width: W, height: H + 60, fill: getComputedStyle(khung).backgroundColor }).forEach(([k, v]) => nen.setAttribute(k, v));
    ban.insertBefore(nen, ban.firstChild);
    const tt = document.createElementNS(ns, 'text');
    Object.entries({ x: 14, y: -14, 'font-size': 18, 'font-weight': 800, fill: cs.getPropertyValue('--chu'), 'font-family': 'Segoe UI, Arial, sans-serif' }).forEach(([k, v]) => tt.setAttribute(k, v));
    tt.textContent = tieuDe; ban.appendChild(tt);
    const ct = document.createElementNS(ns, 'text');
    Object.entries({ x: 14, y: H + 14, 'font-size': 10, fill: cs.getPropertyValue('--chu-phu'), 'font-family': 'Segoe UI, Arial, sans-serif' }).forEach(([k, v]) => ct.setAttribute(k, v));
    ct.textContent = 'VIỆT NAM 34 – Khám phá bản đồ hành chính · Ranh giới: sapnhap.bando.com.vn (Bộ NN&MT) · ĐVHC cập nhật 20/9/2026';
    ban.appendChild(ct);
    // chép chú giải vào ảnh
    const dong = [...document.querySelectorAll('#chu-giai h4, #chu-giai .dong')];
    if (dong.length) {
      const g = document.createElementNS(ns, 'g'), cao = dong.length * 16 + 10;
      g.setAttribute('transform', `translate(10,${H - 30 - cao})`);
      const n = document.createElementNS(ns, 'rect');
      Object.entries({ width: 290, height: cao, rx: 6, fill: cs.getPropertyValue('--be-mat'), opacity: .92, stroke: cs.getPropertyValue('--vien') }).forEach(([k, v]) => n.setAttribute(k, v));
      g.appendChild(n);
      dong.forEach((el, i) => {
        const o = el.querySelector('.o-mau');
        if (o) { const r = document.createElementNS(ns, 'rect'); Object.entries({ x: 8, y: 9 + i * 16, width: 14, height: 10, fill: getComputedStyle(o).backgroundColor, stroke: '#888', 'stroke-width': .5 }).forEach(([k, v]) => r.setAttribute(k, v)); g.appendChild(r); }
        const tx = document.createElementNS(ns, 'text');
        Object.entries({ x: o ? 28 : 8, y: 18 + i * 16, 'font-size': el.tagName === 'H4' ? 11.5 : 10.5, 'font-weight': el.tagName === 'H4' ? 700 : 400, fill: cs.getPropertyValue('--chu'), 'font-family': 'Segoe UI, Arial, sans-serif' }).forEach(([k, v]) => tx.setAttribute(k, v));
        tx.textContent = el.textContent.trim().slice(0, 52); g.appendChild(tx);
      });
      ban.appendChild(g);
    }
    return new XMLSerializer().serializeToString(ban);
  }
  function taiVe(blob, ten) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ten; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function tenTep() {
    const t = trangThai.ma ? dl.theoMa.get(trangThai.ma) : null;
    return 'ban-do-' + (t ? dl.boDau(t.ten).replace(/\s+/g, '-') + '-che-do-' + trangThai.cheDo : 'viet-nam-34-' + trangThai.lop);
  }
  function tieuDe() {
    const t = trangThai.ma ? dl.theoMa.get(trangThai.ma) : null;
    const CD = { 1: 'Hình dạng', 2: 'Hành chính cấp xã', 3: 'Trước và sau sáp nhập' };
    const LOP = { hanhChinh: 'Bản đồ hành chính', danSo: 'Quy mô dân số', dienTich: 'Diện tích tự nhiên', matDo: 'Mật độ dân số' };
    return t ? `${anTen() ? 'Địa phương ?' : t.tenDayDu.toUpperCase()} – ${CD[trangThai.cheDo]}` : `VIỆT NAM 34 TỈNH, THÀNH PHỐ – ${LOP[trangThai.lop]}`;
  }
  BD.svgChuoi = () => taoSVGXuat(tieuDe());
  BD.xuatSVG = () => taiVe(new Blob([taoSVGXuat(tieuDe())], { type: 'image/svg+xml;charset=utf-8' }), tenTep() + '.svg');
  BD.xuatPNG = function () {
    const s = taoSVGXuat(tieuDe());
    const img = new Image(), tl = 2;
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = W * tl; c.height = (H + 60) * tl;
      const ctx = c.getContext('2d'); ctx.scale(tl, tl); ctx.drawImage(img, 0, 0, W, H + 60);
      c.toBlob(b => taiVe(b, tenTep() + '.png'), 'image/png');
    };
    img.onerror = () => alert('Trình duyệt không vẽ được ảnh PNG. Thầy cô dùng nút Tải SVG.');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  };
})();
