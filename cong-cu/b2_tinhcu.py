# Gán tỉnh cũ (trước 01/7/2025) cho từng xã mới bằng điểm bên trong xã ∈ đa giác 63 tỉnh cũ (Free-GIS-Data),
# đối chiếu với bảng chuyển đổi xã cũ -> mới (diachiviet, CC BY 4.0)
import json, sys, collections
pts = json.load(open(sys.argv[1]))['features']
pre = json.load(open(sys.argv[2]))['features']
mp = json.load(open(sys.argv[3]))['dong']
TEN = {'An Giang':'An Giang','Ba Ria - Vung Tau':'Bà Rịa – Vũng Tàu','Bac Giang':'Bắc Giang','Bac Kan':'Bắc Kạn','Bac Lieu':'Bạc Liêu','Bac Ninh':'Bắc Ninh','Ben Tre':'Bến Tre','Binh Dinh':'Bình Định','Binh Duong':'Bình Dương','Binh Phuoc':'Bình Phước','Binh Thuan':'Bình Thuận','Ca Mau':'Cà Mau','Can Tho city':'Cần Thơ','Cao Bang':'Cao Bằng','Da Nang city':'Đà Nẵng','Dak Lak':'Đắk Lắk','Dak Nong':'Đắk Nông','Dien Bien':'Điện Biên','Dong Nai':'Đồng Nai','Dong Thap':'Đồng Tháp','Gia Lai':'Gia Lai','Ha Giang':'Hà Giang','Ha Nam':'Hà Nam','Ha Noi city':'Hà Nội','Ha Tinh':'Hà Tĩnh','Hai Duong':'Hải Dương','Hai Phong city':'Hải Phòng','Hau Giang':'Hậu Giang','Ho Chi Minh city':'TP. Hồ Chí Minh','Hoa Binh':'Hòa Bình','Hung Yen':'Hưng Yên','Khanh Hoa':'Khánh Hòa','Kien Giang':'Kiên Giang','Kon Tum':'Kon Tum','Lai Chau':'Lai Châu','Lam Dong':'Lâm Đồng','Lang Son':'Lạng Sơn','Lao Cai':'Lào Cai','Long An':'Long An','Nam Dinh':'Nam Định','Nghe An':'Nghệ An','Ninh Binh':'Ninh Bình','Ninh Thuan':'Ninh Thuận','Phu Tho':'Phú Thọ','Phu Yen':'Phú Yên','Quang Binh':'Quảng Bình','Quang Nam':'Quảng Nam','Quang Ngai':'Quảng Ngãi','Quang Ninh':'Quảng Ninh','Quang Tri':'Quảng Trị','Soc Trang':'Sóc Trăng','Son La':'Sơn La','Tay Ninh':'Tây Ninh','Thai Binh':'Thái Bình','Thai Nguyen':'Thái Nguyên','Thanh Hoa':'Thanh Hóa','Thua Thien - Hue':'Huế','Tien Giang':'Tiền Giang','Tra Vinh':'Trà Vinh','Tuyen Quang':'Tuyên Quang','Vinh Long':'Vĩnh Long','Vinh Phuc':'Vĩnh Phúc','Yen Bai':'Yên Bái'}
def norm(s): return s.replace('Hoà','Hòa').replace('TP. Hồ Chí Minh','TP. Hồ Chí Minh').replace('Bà Rịa - Vũng Tàu','Bà Rịa – Vũng Tàu').replace('Thừa Thiên Huế','Huế')
polys = []
for f in pre:
    g = f['geometry']; cs = g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for poly in cs:
        xs=[p[0] for p in poly[0]]; ys=[p[1] for p in poly[0]]
        polys.append((TEN[f['properties']['Name']], (min(xs),min(ys),max(xs),max(ys)), poly))
def inring(x,y,r):
    c=False; n=len(r); j=n-1
    for i in range(n):
        xi,yi=r[i][0],r[i][1]; xj,yj=r[j][0],r[j][1]
        if (yi>y)!=(yj>y) and x < (xj-xi)*(y-yi)/(yj-yi)+xi: c=not c
        j=i
    return c
def find(x,y):
    for ten,(a,b,c,d),poly in polys:
        if a<=x<=c and b<=y<=d and inring(x,y,poly[0]) and not any(inring(x,y,h) for h in poly[1:]): return ten
    # gần nhất theo khoảng cách tới đỉnh (đảo nhỏ ngoài đa giác)
    best=None
    for ten,(a,b,c,d),poly in polys:
        dx=max(a-x,0,x-c); dy=max(b-y,0,y-d); dd=dx*dx+dy*dy
        if best is None or dd<best[0]: best=(dd,ten)
    return best[1]+'*'
tab = collections.defaultdict(collections.Counter)
for r in mp:
    if r['tinh_cu']: tab[r['ma_xa_moi']][norm(r['tinh_cu'])] += 1
out = {}; dis = []
for f in pts:
    p=f['properties']; x,y=f['geometry']['coordinates']
    s = find(x,y); gan = s.endswith('*'); s=s.rstrip('*')
    m = tab.get(p['ma'])
    best = m.most_common(1)[0][0] if m else None
    out[p['ma']] = s
    if best != s or gan: dis.append((p['ma'], p['t'], s, gan, dict(m) if m else None))
json.dump(out, open(sys.argv[4],'w'), ensure_ascii=False)
print(len(out), 'khác/gần:', len(dis))
for d in dis: print(d)
