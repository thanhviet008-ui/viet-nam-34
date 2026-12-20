/* LUYỆN TẬP: 6 dạng câu hỏi sinh tự động từ dữ liệu, mỗi lượt 10 câu. */
(function () {
  const VN = window.VN34, dl = VN.dl;
  const LT = VN.luyenTap = {};
  const khungLT = document.getElementById('lt-khung'), diemEl = document.getElementById('lt-diem');
  let cau = [], so = 0, diem = 0, daTraLoi = false;
  const ngauNhien = a => a[Math.floor(Math.random() * a.length)];
  const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const khac = (t, n, loc) => tron(dl.tinh.filter(u => u.ma !== t.ma && (!loc || loc(u)))).slice(0, n);
  const tinhSN = () => dl.tinh.filter(t => t.daSapNhap);
  const tn = t => t.tenDayDu.replace(/^Tỉnh/, 'tỉnh').replace(/^Thành phố/, 'thành phố');
  const tatCaTinhCu = () => [...new Set(dl.xa.map(x => x.tinhCu))];

  const TAO = {
    hinh() {
      const t = ngauNhien(dl.tinh); const ds = tron([t, ...khac(t, 3)]);
      return { loai: 'hinh', de: 'Hình dưới đây là lãnh thổ của tỉnh, thành phố nào?', ma: t.ma, chon: ds.map(u => u.ten), dung: t.ten, giai: `Đây là ${tn(t)}.` };
    },
    vitri() {
      const t = ngauNhien(dl.tinh);
      return { loai: 'vitri', de: `Bấm vào vị trí của <b>${tn(t)}</b> trên bản đồ Việt Nam.`, ma: t.ma, dung: t.ten, giai: `${t.tenDayDu} được tô màu xanh lá trên bản đồ.` };
    },
    tinhcu() {
      if (Math.random() < 0.5) {
        const t = ngauNhien(tinhSN());
        const dung = t.sapNhap.join(' + ');
        const sai = new Set();
        while (sai.size < 3) { const u = ngauNhien(tinhSN().filter(x => x.ma !== t.ma)); sai.add(u.sapNhap.join(' + ')); }
        return { loai: 'chon', de: `${t.tenDayDu} hiện nay được hình thành từ những tỉnh, thành phố nào?`, chon: tron([dung, ...sai]), dung, giai: `${t.tenDayDu} hình thành từ: ${t.sapNhap.join(', ')} (NQ 202/2025/QH15).` };
      }
      const t = ngauNhien(tinhSN());
      const khacTen = t.sapNhap.filter(s => s !== t.ten && s !== 'TP. ' + t.ten);
      const cu = ngauNhien(khacTen.length ? khacTen : t.sapNhap);
      const ds = tron([t, ...khac(t, 3)]);
      return { loai: 'chon', de: `Tỉnh, thành phố cũ <b>${cu}</b> nay thuộc địa phương nào?`, chon: ds.map(u => u.ten), dung: t.ten, giai: `${cu} nay thuộc ${tn(t)} (cùng với ${t.sapNhap.filter(s => s !== cu).join(', ')}).` };
    },
    solieu() {
      const kieu = ngauNhien(['lonNhat', 'nhoNhat', 'hang', 'giaTri']);
      const k = ngauNhien(['dienTich', 'danSo', 'matDo']); const info = dl.TIEU_CHI[k];
      if (kieu === 'lonNhat' || kieu === 'nhoNhat') {
        const ds = tron(dl.tinh).slice(0, 4); const dung = ds.slice().sort((a, b) => kieu === 'lonNhat' ? b[k] - a[k] : a[k] - b[k])[0];
        return { loai: 'chon', de: `Trong các địa phương sau, địa phương nào có <b>${info.ten.toLowerCase()} ${kieu === 'lonNhat' ? 'lớn nhất' : 'nhỏ nhất'}</b>?`, chon: ds.map(u => u.ten), dung: dung.ten,
          giai: ds.map(u => `${u.ten}: ${dl.so(u[k], k === 'dienTich' ? 2 : 0)} ${info.donVi}`).join(' · ') };
      }
      const t = ngauNhien(dl.tinh);
      if (kieu === 'hang') {
        const dung = t['hang_' + k]; const ss = new Set([dung]); while (ss.size < 4) ss.add(Math.max(1, Math.min(34, dung + ngauNhien([-9, -6, -4, -2, 2, 3, 5, 8, 11]))));
        return { loai: 'chon', de: `${t.tenDayDu} xếp hạng thứ mấy về <b>${info.ten.toLowerCase()}</b> trong 34 tỉnh, thành phố?`, chon: tron([...ss]).map(x => 'Hạng ' + x + '/34'), dung: 'Hạng ' + dung + '/34', giai: `${t.ten}: ${dl.so(t[k], k === 'dienTich' ? 2 : 0)} ${info.donVi}, hạng ${dung}/34.` };
      }
      const v = t[k]; const fm = x => dl.so(x, k === 'dienTich' ? 0 : 0) + ' ' + info.donVi;
      const he = tron([0.55, 0.7, 1.45, 1.8, 2.3]).slice(0, 3);
      return { loai: 'chon', de: `<b>${info.ten}</b> của ${tn(t)} là khoảng bao nhiêu?`, chon: tron([fm(v), ...he.map(h => fm(v * h))]), dung: fm(v), giai: `${t.ten}: ${dl.so(v, k === 'dienTich' ? 2 : 0)} ${info.donVi}.` };
    },
    tiepgiap() {
      const t = ngauNhien(dl.tinh.filter(u => dl.lanCan.get(u.ma).length));
      const lc = dl.lanCan.get(t.ma);
      if (Math.random() < 0.6) {
        const dung = dl.theoMa.get(ngauNhien(lc)); const sai = khac(t, 3, u => !lc.includes(u.ma));
        return { loai: 'chon', de: `Địa phương nào sau đây <b>tiếp giáp</b> với ${tn(t)}?`, chon: tron([dung, ...sai]).map(u => u.ten), dung: dung.ten, giai: `${t.ten} tiếp giáp: ${lc.map(m => dl.theoMa.get(m).ten).join(', ')}.` };
      }
      const dung = lc.length; const ss = new Set([dung]); while (ss.size < 4) ss.add(Math.max(1, dung + ngauNhien([-3, -2, -1, 1, 2, 3])));
      return { loai: 'chon', de: `${t.tenDayDu} tiếp giáp với bao nhiêu tỉnh, thành phố?`, chon: tron([...ss]).map(String), dung: String(dung), giai: `${t.ten} tiếp giáp ${dung} địa phương: ${lc.map(m => dl.theoMa.get(m).ten).join(', ')}.` };
    },
    bang() {
      const ds = tron(dl.tinh).slice(0, 4);
      const kieu = ngauNhien(['matDoMax', 'tinhMatDo', 'tiLe', 'bieuDo']);
      const bangHTML = `<table class="bang" style="max-width:620px;margin:8px 0"><thead><tr><th>Tỉnh, thành phố</th><th class="so">Diện tích (km²)</th><th class="so">Dân số (người)</th></tr></thead><tbody>${ds.map(u => `<tr><td>${u.ten}</td><td class="so">${dl.so(u.dienTich, 2)}</td><td class="so">${dl.so(u.danSo)}</td></tr>`).join('')}</tbody></table><p class="ghi-chu">Nguồn: Nghị quyết 202/2025/QH15 và bảng số liệu đợt sắp xếp 2025.</p>`;
      if (kieu === 'matDoMax') {
        const dung = ds.slice().sort((a, b) => b.matDo - a.matDo)[0];
        return { loai: 'chon', bang: bangHTML, de: 'Dựa vào bảng số liệu, địa phương nào có <b>mật độ dân số cao nhất</b>?', chon: ds.map(u => u.ten), dung: dung.ten, giai: ds.map(u => `${u.ten}: ${dl.so(u.matDo)} người/km²`).join(' · ') + ' (mật độ = dân số ÷ diện tích).' };
      }
      if (kieu === 'tinhMatDo') {
        const t = ds[0]; const v = Math.round(t.matDo); const fm = x => dl.so(x) + ' người/km²';
        return { loai: 'chon', bang: bangHTML, de: `Tính mật độ dân số của <b>${t.ten}</b> (làm tròn đến hàng đơn vị).`, chon: tron([fm(v), fm(Math.round(v * 1.18)), fm(Math.round(v * 0.82)), fm(Math.round(v * 1.45))]), dung: fm(v), giai: `${dl.so(t.danSo)} ÷ ${dl.so(t.dienTich, 2)} ≈ ${dl.so(v)} người/km².` };
      }
      if (kieu === 'tiLe') {
        const t = ds[0]; const v = t.tiLeDS * 100; const fm = x => dl.so(x, 1) + '%';
        return { loai: 'chon', bang: bangHTML, de: `Dân số của <b>${t.ten}</b> chiếm khoảng bao nhiêu phần trăm dân số cả nước (${dl.so(dl.tong.danSo)} người)?`, chon: tron([fm(v), fm(v * 1.6), fm(v * 0.55), fm(v * 2.4)]), dung: fm(v), giai: `${dl.so(t.danSo)} ÷ ${dl.so(dl.tong.danSo)} × 100 ≈ ${fm(v)}.` };
      }
      // đọc biểu đồ
      const k = ngauNhien(['danSo', 'dienTich']); const dung = ds.slice().sort((a, b) => a[k] - b[k])[0];
      return { loai: 'chon', bieuDo: { ds, k }, de: `Quan sát biểu đồ, địa phương nào có <b>${dl.TIEU_CHI[k].ten.toLowerCase()} nhỏ nhất</b>?`, chon: tron(ds.map(u => u.ten)), dung: dung.ten, giai: ds.map(u => `${u.ten}: ${dl.so(u[k])}`).join(' · ') };
    }
  };

  LT.batDau = function () {
    const d = document.getElementById('lt-dang').value;
    const kieu = d === 'tron' ? Object.keys(TAO) : [d];
    cau = []; for (let i = 0; i < 10; i++) cau.push(TAO[kieu[i % kieu.length]]());
    cau = d === 'tron' ? tron(cau) : cau;
    so = 0; diem = 0; veCau();
  };

  function veCau() {
    daTraLoi = false;
    diemEl.textContent = `Câu ${so + 1}/10 · Điểm: ${diem}`;
    const c = cau[so];
    khungLT.innerHTML = `<div class="lt-tien-do"><div style="width:${so * 10}%"></div></div><div class="lt-cau">Câu ${so + 1}. ${c.de}</div>${c.bang || ''}<div id="lt-minh-hoa"></div><div class="lt-lua-chon"></div><div id="lt-ph"></div>`;
    const mh = d3.select('#lt-minh-hoa');
    if (c.loai === 'hinh') {
      const f = dl.datLien(dl.geoTheoMa.get(c.ma));
      const s = mh.append('div').attr('class', 'lt-hinh').append('svg').attr('viewBox', '0 0 520 300');
      const p = d3.geoMercator().fitExtent([[20, 20], [500, 280]], f);
      s.append('path').attr('d', d3.geoPath(p)(f)).attr('fill', '#dd9b73').attr('stroke', '#a85a2e');
    }
    if (c.bieuDo) {
      const { ds, k } = c.bieuDo; const s = mh.append('svg').attr('viewBox', '0 0 560 220').style('max-width', '560px').style('width', '100%');
      const x = d3.scaleBand().domain(ds.map(u => u.ten)).range([50, 540]).padding(.35), y = d3.scaleLinear().domain([0, d3.max(ds, u => u[k])]).nice().range([190, 20]);
      s.append('g').attr('transform', 'translate(0,190)').call(d3.axisBottom(x));
      s.append('g').attr('transform', 'translate(50,0)').call(d3.axisLeft(y).ticks(5).tickFormat(v => k === 'danSo' ? dl.so(v / 1e6, 1) : dl.so(v)));
      s.append('text').attr('x', 6).attr('y', 12).attr('font-size', 11).attr('fill', 'currentColor').text(k === 'danSo' ? 'Triệu người' : 'km²');
      s.selectAll('rect.c').data(ds).join('rect').attr('x', u => x(u.ten)).attr('width', x.bandwidth()).attr('y', u => y(u[k])).attr('height', u => 190 - y(u[k])).attr('fill', '#0b6fb8');
    }
    if (c.loai === 'vitri') {
      const s = mh.append('div').attr('class', 'lt-ban-do').append('svg').attr('viewBox', '0 0 600 520');
      const fs = dl.tinhGeo;
      const p = d3.geoMercator().fitExtent([[10, 10], [590, 510]], { type: 'FeatureCollection', features: fs });
      s.append('g').selectAll('path').data(fs).join('path').attr('d', d3.geoPath(p)).attr('fill', '#e9eef2').attr('stroke', '#9aa9b6').attr('stroke-width', .6)
        .style('cursor', 'pointer')
        .on('click', function (e, f) {
          if (daTraLoi) return;
          const dung = f.properties.ma === c.ma;
          d3.select(this).attr('fill', dung ? '#49c27f' : '#e05a5a');
          if (!dung) s.selectAll('path').filter(g => g.properties.ma === c.ma).attr('fill', '#49c27f');
          ketQua(dung, dung ? '' : `Em đã chọn ${tn(dl.theoMa.get(f.properties.ma))}.`);
        });
      return;
    }
    const lc = d3.select('.lt-lua-chon');
    c.chon.forEach(ch => lc.append('button').html(ch).on('click', function () {
      if (daTraLoi) return;
      const dung = ch === c.dung;
      d3.select(this).classed(dung ? 'dung' : 'sai', true);
      lc.selectAll('button').filter(function () { return this.innerHTML === c.dung; }).classed('dung', true);
      lc.selectAll('button').attr('disabled', true);
      ketQua(dung);
    }));
  }

  function ketQua(dung, them = '') {
    daTraLoi = true; if (dung) diem++;
    const c = cau[so];
    document.getElementById('lt-ph').innerHTML = `<div class="lt-phan-hoi ${dung ? 'dung' : 'sai'}">${dung ? '✅ Chính xác!' : '❌ Chưa đúng. Đáp án: ' + c.dung + '.'} ${them} <br><span style="font-weight:400">${c.giai}</span></div>
      <p><button class="nut nut-nhan" id="lt-tiep">${so < 9 ? 'Câu tiếp theo ▶' : 'Xem kết quả'}</button></p>`;
    diemEl.textContent = `Câu ${so + 1}/10 · Điểm: ${diem}`;
    document.getElementById('lt-tiep').addEventListener('click', () => { so++; so < 10 ? veCau() : ketThuc(); });
  }
  function ketThuc() {
    const nx = diem >= 9 ? 'Xuất sắc! 🎉' : diem >= 7 ? 'Rất tốt! 👏' : diem >= 5 ? 'Khá tốt, cố gắng thêm nhé!' : 'Em hãy ôn lại và thử lần nữa nhé!';
    khungLT.innerHTML = `<div class="lt-tien-do"><div style="width:100%"></div></div><div style="text-align:center;padding:30px 10px"><div style="font-size:3rem;font-weight:900;color:var(--xanh-dam)">${diem}/10</div><p style="font-size:1.3rem">${nx}</p><button class="nut nut-nhan" id="lt-lai">↻ Làm lượt mới</button></div>`;
    diemEl.textContent = `Kết quả: ${diem}/10`;
    document.getElementById('lt-lai').addEventListener('click', LT.batDau);
  }
  LT.moDau = function () {
    if (cau.length) return;
    khungLT.innerHTML = `<div style="padding:20px"><p style="font-size:1.1rem">Các dạng luyện tập:</p><ul class="ds-gach">
      <li>Nhìn hình dạng bản đồ đoán tên tỉnh, thành phố</li><li>Xác định vị trí tỉnh, thành phố trên bản đồ Việt Nam</li>
      <li>Nhận biết những tỉnh, thành phố cũ được sáp nhập</li><li>Trắc nghiệm về diện tích, dân số và thứ hạng</li>
      <li>Nhận biết các tỉnh, thành phố tiếp giáp nhau</li><li>Khai thác bảng số liệu và biểu đồ</li></ul>
      <p class="ghi-chu">Câu hỏi được sinh ngẫu nhiên từ dữ liệu của phần mềm, mỗi lượt một khác.</p></div>`;
  };
  document.getElementById('lt-bat-dau').addEventListener('click', LT.batDau);
})();
