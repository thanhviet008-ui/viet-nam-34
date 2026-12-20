#!/usr/bin/env bash
# DỰNG LẠI DỮ LIỆU BẢN ĐỒ VÀ DANH SÁCH CẤP XÃ (dành cho người biết dùng dòng lệnh; thầy cô không cần chạy).
# Cần: Python 3, Node.js, mapshaper (npm i -g mapshaper), curl.  Chạy:  bash cong-cu/dung-lai.sh
set -euo pipefail
GOC="$(cd "$(dirname "$0")/.." && pwd)"; export NGUON="$GOC/../vn34-nguon"; LAM="$GOC/../vn34-lam"
mkdir -p "$NGUON/tlq/prov" "$NGUON/tlq/ward" "$NGUON/hc" "$NGUON/fgd" "$LAM"
R=https://raw.githubusercontent.com/thanglequoc/vietnamese-provinces-database/master/json
curl -sSf -o "$NGUON/full.json" "$R/full_json_generated_data_vn_units.json"
python3 - "$NGUON" <<'PY'
import json,sys; n=sys.argv[1]; d=json.load(open(n+'/full.json'))
R='https://raw.githubusercontent.com/thanglequoc/vietnamese-provinces-database/master/json/geojson'
with open(n+'/urls.txt','w') as f:
  for p in d:
    pf=p['Code']+'_'+p['CodeName']; f.write(f"{R}/{pf}/{pf}.geojson {n}/tlq/prov/{p['Code']}.geojson\n")
    for w in p['Wards']: f.write(f"{R}/{pf}/wards/{w['Code']}_{w['CodeName']}.geojson {n}/tlq/ward/{w['Code']}.geojson\n")
PY
xargs -P 16 -n 2 sh -c 'curl -sSf -o "$1" "$0"' < "$NGUON/urls.txt"
H=https://raw.githubusercontent.com/HuyChuong/vietnam-administrative-units/main/data
for f in xa.json xa-cu-moi.json tinh.json; do curl -sSf -o "$NGUON/hc/$f" "$H/$f"; done
F="https://raw.githubusercontent.com/nguyenduy1133/Free-GIS-Data/main/Vietnam%20Administrative%20Divisions%20(Pre-2025)%20-%20%C4%90%C6%A1n%20v%E1%BB%8B%20h%C3%A0nh%20ch%C3%ADnh%20Vi%E1%BB%87t%20Nam%20(Tr%C6%B0%E1%BB%9Bc%202025)/Provinces_included_Paracel_SpratlyIslands.geojson"
curl -sSf -o "$NGUON/fgd/pre_Provinces_included_Paracel_SpratlyIslands.geojson" "$F"
cd "$LAM"
python3 "$GOC/cong-cu/b1_gop.py" "$NGUON/tlq" .
mapshaper -i xa/*.geojson combine-files -merge-layers name=xa -simplify 8% keep-shapes -clean -o xa_all.topojson format=topojson quantization=1000000
mapshaper -i xa_all.topojson -points inner -o xa_pts.json format=geojson
python3 "$GOC/cong-cu/b2_tinhcu.py" xa_pts.json "$NGUON/fgd/pre_Provinces_included_Paracel_SpratlyIslands.geojson" "$NGUON/hc/xa-cu-moi.json" tinhcu.json
python3 "$GOC/cong-cu/b2b_chot_tinh_cu.py" tinhcu.json "$NGUON/hc/xa-cu-moi.json"   # xem danh sách 'khác/gần' ở bước trên, sửa OVR nếu cần
mapshaper -i xa_all.topojson -join tinhcu.csv keys=ma,ma string-fields=ma,tinhCu -simplify 30% keep-shapes -dissolve t name=tinh + -dissolve tinhCu copy-fields=t name=tinhCu target=xa -o target=tinh,tinhCu qg.topojson format=topojson quantization=100000 id-field=t,tinhCu
mkdir -p split
for t in $(python3 -c "import json;print(' '.join(p['Code'] for p in json.load(open('$NGUON/full.json'))))"); do
  mapshaper -i xa_all.topojson name=xa -filter "t=='$t'" -filter-fields ma -o split/$t.topojson format=topojson quantization=100000 id-field=ma
done
python3 "$GOC/cong-cu/b3_xuat.py" "$LAM" "$GOC"
echo "Xong. Mở index.html, vào trang Nguồn dữ liệu để xem kết quả tự kiểm tra; sửa du-lieu/thong-ke/tinh-34.js nếu số đơn vị cấp xã thay đổi."
