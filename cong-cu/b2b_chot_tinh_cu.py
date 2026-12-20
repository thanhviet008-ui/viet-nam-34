# Chốt tỉnh cũ cho từng xã: ưu tiên bảng chuyển đổi (đa số), dùng kết quả không gian khi bảng thiếu; OVR = sửa tay đã kiểm tra.
import json, sys, collections
tc = json.load(open(sys.argv[1])); mp = json.load(open(sys.argv[2]))['dong']
def norm(s): return s.replace('Bà Rịa - Vũng Tàu', 'Bà Rịa – Vũng Tàu').replace('Thừa Thiên Huế', 'Huế')
c = collections.defaultdict(collections.Counter)
for r in mp:
    if r['tinh_cu']: c[r['ma_xa_moi']][norm(r['tinh_cu'])] += 1
OVR = {'25534': 'Tây Ninh'}  # xã Tân Thành (Tân Châu cũ): bảng chuyển đổi nhầm với "Tân Thạnh" của Long An
out = {k: OVR.get(k) or (c[k].most_common(1)[0][0] if k in c else v) for k, v in tc.items()}
json.dump(out, open('tinhcu_final.json', 'w'), ensure_ascii=False)
with open('tinhcu.csv', 'w') as f:
    f.write('ma,tinhCu\n'); [f.write(f'{k},"{v}"\n') for k, v in out.items()]
print(len(set(out.values())), 'tỉnh cũ')
