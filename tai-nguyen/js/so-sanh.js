/* SO SÁNH 2–4 TỈNH, THÀNH PHỐ: hình dạng (cùng tỉ lệ, phép chiếu đồng diện tích), bảng số liệu, biểu đồ. */
(function () {
  const VN = window.VN34, dl = VN.dl;
  const SS = VN.soSanh = {};
  const MAU = ['#0b6fb8', '#e8833a', '#1f9d55', '#9b59b6'];
  let chon = ['01', '79'];
  const sel = document.getElementById('ss-chon');

  // phần đất liền và đảo gần bờ (bỏ quần đảo, đảo ở xa để so sánh hình dạng)
  dl.datLien = function (f) {
    const g = f.geometry, polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    let lon = null, aMax = -1;
    polys.forEach(c => { const a = d3.geoArea({ type: 'Polygon', coordinates: c }); if (a > aMax) { aMax = a; lon = c; } });
    const tam = d3.geoCentroid({ type: 'Polygon', coordinates: lon });
    const giu = polys.filter(c => d3.geoDistance(tam, d3.geoCentroid({ type: 'Polygon', coordinates: c })) < 1.5 * Math.PI / 180 * 1.2);
    return { type: 'Feature', properties: f.properties, geometry: { type: 'MultiPolygon', coordinates: giu } };
  };

  SS.khoiTao = function () {
    sel.innerHTML = '<option value="">— chọn —</option>' + dl.tinhTheoTen.map(t => `<option value="${t.ma}">${t.ten}</option>`).join('');
    sel.addEventListener('change', () => { if (sel.value) SS.them(sel.value); sel.value = ''; });
    document.getElementById('ss-cung-ti-le').addEventListener('change', SS.ve);
  };
  SS.them = function (ma) {
    if (chon.includes(ma)) return;
    if (chon.length >= 4) { alert('Chỉ so sánh tối đa 4 địa phương. Thầy cô bỏ bớt một địa phương trước.'); return; }
    chon.push(ma); SS.ve();
  };
  SS.datChon = ds => { chon = ds.slice(0, 4); SS.ve(); };

  SS.ve = function () {
    document.getElementById('ss-chip').innerHTML = chon.map((m, i) => `<span class="chip" style="background:${MAU[i]}">${dl.theoMa.get(m).ten}<button data-ma="${m}" title="Bỏ">✕</button></span>`).join('') +
      (chon.length < 2 ? '<span class="ghi-chu">Chọn ít nhất 2 địa phương.</span>' : '');
    document.querySelectorAll('#ss-chip button').forEach(b => b.addEventListener('click', () => { chon = chon.filter(x => x !== b.dataset.ma); SS.ve(); }));
    const ds = chon.map(m => dl.theoMa.get(m));
    veHinh(ds); veBang(ds); veBieuDo(ds);
  };

  function veHinh(ds) {
    const host = document.getElementById('ss-hinh'); host.innerHTML = '';
    if (!ds.length) return;
    const cung = document.getElementById('ss-cung-ti-le').checked;
    const w = 300, h = 260, le = 16;
    const hinh = ds.map(t => dl.datLien(dl.geoTheoMa.get(t.ma)));
    const pj = hinh.map(f => d3.geoAzimuthalEqualArea().rotate(d3.geoCentroid(f).map(v => -v)).scale(1).translate([0, 0]));
    let chung = Infinity;
    hinh.forEach((f, i) => { const b = d3.geoPath(pj[i]).bounds(f); chung = Math.min(chung, (w - 2 * le) / (b[1][0] - b[0][0]), (h - 2 * le - 14) / (b[1][1] - b[0][1])); });
    hinh.forEach((f, i) => {
      const t = ds[i], p = pj[i];
      if (cung) p.scale(chung).translate([w / 2, (h - 14) / 2]);
      else p.fitExtent([[le, le], [w - le, h - le - 14]], f);
      const fig = d3.select(host).append('figure');
      const s = fig.append('svg').attr('viewBox', `0 0 ${w} ${h}`);
      s.append('path').attr('d', d3.geoPath(p)(f)).attr('fill', MAU[i]).attr('fill-opacity', .85).attr('stroke', '#fff').attr('stroke-width', 1)
        .attr('transform', null);
      if (cung) {
        // thước 50 km
        const km = 50, px = km / 6371 * chung;
        s.append('line').attr('x1', 12).attr('x2', 12 + px).attr('y1', h - 10).attr('y2', h - 10).attr('stroke', 'currentColor').attr('stroke-width', 3);
        s.append('text').attr('x', 16 + px).attr('y', h - 6).attr('font-size', 11).attr('fill', 'currentColor').text('50 km');
      }
      fig.append('figcaption').html(`${t.ten} <span class="ghi-chu">· ${dl.so(t.dienTich, 0)} km²</span>`);
    });
    d3.select(host).append('p').attr('class', 'ghi-chu').style('grid-column', '1/-1').text(cung
      ? 'Các hình vẽ cùng một tỉ lệ bằng phép chiếu đồng diện tích, nên độ lớn hình tương ứng diện tích thật. Không vẽ các quần đảo, đảo ở xa bờ.'
      : 'Mỗi hình được phóng cho vừa khung để thấy rõ hình dạng – KHÔNG dùng để so sánh độ lớn.');
  }

  function veBang(ds) {
    const dong = [
      ['Loại đơn vị', t => t.loai === 'Thành phố' ? 'Thành phố TW' : 'Tỉnh'],
      ['Hình thành từ', t => t.daSapNhap ? t.sapNhap.join(', ') : 'Không sáp nhập'],
      ['Diện tích (km²)', t => dl.so(t.dienTich, 2), 'dienTich'],
      ['Hạng diện tích', t => t.hang_dienTich + '/34'],
      ['Dân số (người)', t => dl.so(t.danSo), 'danSo'],
      ['Hạng dân số', t => t.hang_danSo + '/34'],
      ['Mật độ (người/km²)', t => dl.so(t.matDo), 'matDo'],
      ['Hạng mật độ', t => t.hang_matDo + '/34'],
      ['Đơn vị cấp xã', t => t.tongXa, 'tongXa'],
      ['Xã / Phường / Đặc khu', t => `${t.soXa} / ${t.soPhuong} / ${t.soDacKhu}`]
    ];
    document.getElementById('ss-bang').innerHTML = `<thead><tr><th>Tiêu chí</th>${ds.map((t, i) => `<th style="color:${MAU[i]}">${t.ten}</th>`).join('')}</tr></thead><tbody>` +
      dong.map(([ten, f, k]) => {
        const maxV = k ? d3.max(ds, t => t[k]) : null;
        return `<tr><td>${ten}</td>${ds.map(t => `<td class="so" style="white-space:normal">${k && t[k] === maxV && ds.length > 1 ? '<b>' + f(t) + ' ▲</b>' : f(t)}</td>`).join('')}</tr>`;
      }).join('') + '</tbody>';
  }

  function veBieuDo(ds) {
    const host = document.getElementById('ss-bieu-do'); host.innerHTML = '';
    if (!ds.length) return;
    const TC = [['dienTich', 'Diện tích (km²)'], ['danSo', 'Dân số (người)'], ['matDo', 'Mật độ (người/km²)'], ['tongXa', 'Số đơn vị cấp xã']];
    const w = Math.max(host.clientWidth, 320), hk = 34 + ds.length * 20;
    const s = d3.select(host).append('svg').attr('viewBox', `0 0 ${w} ${TC.length * hk + 6}`).attr('width', '100%');
    TC.forEach(([k, ten], j) => {
      const g = s.append('g').attr('transform', `translate(0,${j * hk})`);
      g.append('text').attr('y', 16).attr('font-weight', 700).text(ten);
      const x = d3.scaleLinear().domain([0, d3.max(ds, t => t[k])]).range([0, w - 210]);
      ds.forEach((t, i) => {
        g.append('text').attr('x', 108).attr('y', 36 + i * 20).attr('text-anchor', 'end').attr('font-size', 11).text(t.ten);
        g.append('rect').attr('x', 114).attr('y', 25 + i * 20).attr('height', 15).attr('rx', 3).attr('fill', MAU[i]).attr('width', 0).transition().duration(500).attr('width', x(t[k]));
        g.append('text').attr('x', 118 + x(t[k])).attr('y', 36 + i * 20).attr('font-size', 11).text(dl.so(t[k]));
      });
    });
  }
})();
