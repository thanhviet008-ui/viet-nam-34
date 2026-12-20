/* BẢNG XẾP HẠNG ĐỊA LÍ VIỆT NAM – thứ hạng tự tính từ bộ số liệu thống nhất. */
(function () {
  const VN = window.VN34, dl = VN.dl;
  const XH = VN.xepHang = {};
  const tc = document.getElementById('xh-tieu-chi'), tt = document.getElementById('xh-thu-tu'), tim = document.getElementById('xh-tim');
  const COT = ['dienTich', 'danSo', 'matDo', 'tongXa', 'soXa', 'soPhuong', 'soDacKhu'];
  const MAU = { dienTich: '#1f9d55', danSo: '#0b6fb8', matDo: '#e8833a', tongXa: '#7b4fb3', soXa: '#4f9a3a', soPhuong: '#d9822b', soDacKhu: '#2b8bd9' };

  XH.ve = function () {
    const k = tc.value, tang = tt.value === 'tang', q = dl.boDau(tim.value);
    const ds = dl.tinh.slice().sort((a, b) => tang ? a[k] - b[k] || dl.sapXepTen(a, b) : b[k] - a[k] || dl.sapXepTen(a, b));
    const loc = ds.filter(t => !q || t.khoa.includes(q));
    const tcInfo = dl.TIEU_CHI[k];
    document.getElementById('xh-bang').innerHTML = `<thead><tr><th class="so">Hạng</th><th>Tỉnh, thành phố</th>${COT.map(c => `<th class="so${c === k ? ' dang-chon' : ''}" data-cot="${c}" title="Bấm để xếp theo cột này">${dl.TIEU_CHI[c].ten}${c === k ? (tang ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>` +
      loc.map(t => `<tr><td class="so"><b>${t['hang_' + k]}</b></td><td><button class="lien-ket" data-ma="${t.ma}">${t.ten}</button> <span class="ghi-chu">${t.loai === 'Thành phố' ? 'TP' : ''}</span></td>${COT.map(c => `<td class="so">${dl.so(t[c], dl.TIEU_CHI[c].le)}</td>`).join('')}</tr>`).join('') + '</tbody>' +
      `<tfoot><tr><td></td><td><b>Cả nước</b></td>${COT.map(c => `<td class="so"><b>${dl.so(dl.tong[c], dl.TIEU_CHI[c].le)}</b></td>`).join('')}</tr></tfoot>`;
    document.querySelectorAll('#xh-bang .lien-ket').forEach(b => b.addEventListener('click', () => VN.app.chonTinh(b.dataset.ma, true)));
    document.querySelectorAll('#xh-bang th[data-cot]').forEach(th => th.addEventListener('click', () => {
      if (tc.value === th.dataset.cot) tt.value = tang ? 'giam' : 'tang'; else tc.value = th.dataset.cot;
      XH.ve();
    }));
    // biểu đồ thanh ngang
    const host = document.getElementById('xh-bieu-do'); host.innerHTML = '';
    const w = Math.max(host.clientWidth, 320), hang = 22, h = loc.length * hang + 50, trai = 118, phai = 90;
    const s = d3.select(host).append('svg').attr('viewBox', `0 0 ${w} ${h}`).attr('width', '100%');
    s.append('text').attr('x', 0).attr('y', 14).attr('font-weight', 700).attr('font-size', 13).text(`${tcInfo.ten} (${tcInfo.donVi})`);
    const x = d3.scaleLinear().domain([0, d3.max(dl.tinh, t => t[k]) || 1]).range([0, w - trai - phai]);
    const g = s.append('g').attr('transform', `translate(${trai},28)`);
    const r = g.selectAll('g').data(loc).join('g').attr('transform', (d, i) => `translate(0,${i * hang})`).style('cursor', 'pointer').on('click', (e, d) => VN.app.chonTinh(d.ma, true));
    r.append('text').attr('x', -6).attr('y', hang / 2 + 4).attr('text-anchor', 'end').text(d => `${d['hang_' + k]}. ${d.ten}`);
    r.append('rect').attr('height', hang - 6).attr('y', 3).attr('rx', 3).attr('fill', MAU[k]).attr('width', 0).transition().duration(500).attr('width', d => x(d[k]));
    r.append('text').attr('x', d => x(d[k]) + 4).attr('y', hang / 2 + 4).attr('font-size', 11).text(d => dl.so(d[k], k === 'dienTich' ? 0 : tcInfo.le));
    r.append('title').text(d => `${d.tenDayDu}: ${dl.so(d[k], tcInfo.le)} ${tcInfo.donVi} – hạng ${d['hang_' + k]}/34`);
  };
  [tc, tt].forEach(el => el.addEventListener('change', XH.ve));
  tim.addEventListener('input', XH.ve);
})();
