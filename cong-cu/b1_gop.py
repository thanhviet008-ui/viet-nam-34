# Gộp tệp GeoJSON tỉnh và xã (thanglequoc, nguồn sapnhap.bando.com.vn) thành tệp theo tỉnh
import json, glob, os, sys
src, out = sys.argv[1], sys.argv[2]
full = json.load(open(os.path.join(src, '..', 'full.json')))
os.makedirs(out + '/xa', exist_ok=True)
feats = []
for p in full:
    d = json.load(open(f'{src}/prov/{p["Code"]}.geojson'))
    f = d['features'][0]
    feats.append({'type': 'Feature', 'properties': {'ma': p['Code'], 'dtGis': f['properties'].get('areaKm2')}, 'geometry': f['geometry']})
    wf = []
    for w in p['Wards']:
        g = json.load(open(f'{src}/ward/{w["Code"]}.geojson'))['features'][0]
        wf.append({'type': 'Feature', 'properties': {'ma': w['Code'], 't': p['Code'], 'dtGis': g['properties'].get('areaKm2')}, 'geometry': g['geometry']})
    json.dump({'type': 'FeatureCollection', 'features': wf}, open(f'{out}/xa/{p["Code"]}.geojson', 'w'), separators=(',', ':'))
json.dump({'type': 'FeatureCollection', 'features': feats}, open(f'{out}/tinh.geojson', 'w'), separators=(',', ':'))
print('ok', len(feats))
