# Xuất dữ liệu cho phần mềm: bản đồ (JS bọc TopoJSON) và thống kê (JS), tách riêng
import json, sys, os, collections
NGUON = os.environ.get('NGUON', 'nguon')
W, APP = sys.argv[1], sys.argv[2]
BD = f'{APP}/du-lieu/ban-do'; TK = f'{APP}/du-lieu/thong-ke'
NGAY = '20/12/2026'
def wjs(path, head, obj):
    with open(path, 'w', encoding='utf-8') as f:
        f.write(head + json.dumps(obj, ensure_ascii=False, separators=(',', ':')) + ';\n')
qg = json.load(open(f'{W}/qg.topojson'))
wjs(f'{BD}/toan-quoc.js', '/* Bản đồ toàn quốc: 34 tỉnh, thành (lớp tinh) và 63 tỉnh, thành cũ trước 01/7/2025 (lớp tinhCu).\n   Dựng bằng cách hợp các xã, phường, đặc khu theo tỉnh (xem NGUON-DU-LIEU.md). Không sửa tay. */\nwindow.VN34=window.VN34||{};VN34.banDoToanQuoc=', qg)
full = json.load(open(NGUON + '/full.json'))
for p in full:
    t = json.load(open(f'{W}/split/{p["Code"]}.topojson'))
    wjs(f'{BD}/xa/{p["Code"]}.js', f'/* Ranh giới xã, phường, đặc khu – {p["FullName"]}. Mã theo danh mục ĐVHC. Không sửa tay. */\nwindow.VN34=window.VN34||{{}};VN34.banDoXa=VN34.banDoXa||{{}};VN34.banDoXa["{p["Code"]}"]=', t)
# ---- thống kê cấp xã (diachiviet, CC BY 4.0; đối chiếu thanglequoc) ----
hc = json.load(open(NGUON + '/hc/xa.json'))['dong']
tl = {w['Code']: w['AdministrativeUnitShortName'] for p in full for w in p['Wards']}
tc = json.load(open(f'{W}/tinhcu_final.json'))
bs = {}
for r in json.load(open(NGUON + '/hc/xa-cu-moi.json'))['dong']:
    if r['tinh_cu'] == '' and r['pham_vi'] == 'đến 20/9/2026': bs[r['ma_xa_moi']] = '388/NQ-UBTVQH16'
    if r['tinh_cu'] == '' and r['pham_vi'] == 'đến 30/4/2026': bs[r['ma_xa_moi']] = '237/NQ-UBTVQH16'
rows = []
for r in hc:
    loai = r['loai']; assert tl[r['ma_xa']] == loai, r
    ten = r['ten'][len(loai)+1:] if r['ten'].startswith(loai + ' ') else r['ten']
    rows.append([r['ma_xa'], ten, {'Xã':'X','Phường':'P','Đặc khu':'D'}[loai], r['ma_tinh'], r['dien_tich_km2'] if r['dien_tich_km2'] != '' else None,
                 r['quy_mo_dan_so'] if r['quy_mo_dan_so'] != '' else None, r['nghi_quyet'].replace('Nghị quyết số ', '') + ('; ' + bs[r['ma_xa']] if r['ma_xa'] in bs else ''), tc[r['ma_xa']]])
rows.sort(key=lambda r: r[0])
wjs(f'{TK}/don-vi-cap-xa.js', '/* 3.321 đơn vị hành chính cấp xã (cập nhật đến Nghị quyết 388/NQ-UBTVQH16, hiệu lực 20/9/2026).\n   Mỗi dòng: [mã, tên, loại (X=xã, P=phường, D=đặc khu), mã tỉnh, diện tích km², quy mô dân số, nghị quyết, tỉnh cũ trước 01/7/2025].\n   Diện tích, dân số cấp xã theo các nghị quyết của UBTVQH năm 2025 (tổng hợp: Địa Chỉ Việt, CC BY 4.0). */\nwindow.VN34=window.VN34||{};VN34.donViCapXa=', rows)
cnt = collections.Counter((r[3], r[2]) for r in rows)
print('xa rows', len(rows))
json.dump({k: [cnt[(k,'X')], cnt[(k,'P')], cnt[(k,'D')]] for k in {r[3] for r in rows}}, open(f'{W}/dem.json','w'))
