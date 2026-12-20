# HƯỚNG DẪN CẬP NHẬT DỮ LIỆU

Dữ liệu thống kê và dữ liệu bản đồ được **tách riêng**. Thầy cô sửa số liệu bằng Notepad, không cần lập trình. Sau khi sửa, mở lại `index.html` (hoặc bấm F5) rồi vào trang **📚 Nguồn dữ liệu** xem mục *Kết quả tự kiểm tra* – tất cả phải có dấu ✅.

> Mở tệp bằng Notepad: chuột phải → *Open with* → *Notepad*. Khi lưu, chọn mã hóa **UTF-8**. Giữ nguyên dấu phẩy, dấu nháy `'`, dấu ngoặc.
> Số thập phân viết bằng **dấu chấm** (ví dụ `9888.91`), số nguyên không có dấu chấm ngăn cách (ví dụ `4952238`).

## 1. Sửa diện tích, dân số, loại đơn vị của tỉnh, thành – `du-lieu/thong-ke/tinh-34.js`

Mỗi địa phương một dòng, ví dụ:

```js
{ ma: '91', ten: 'An Giang', tenDayDu: 'Tỉnh An Giang', loai: 'Tỉnh', sapNhap: ['An Giang', 'Kiên Giang'], dienTich: 9888.91, danSo: 4952238, nguonSo: 'NQ202', tongCapXa: 102, trungTam: 'Kiên Giang (cũ)', vung: 'Đồng bằng sông Cửu Long' },
```

| Trường | Ý nghĩa |
|---|---|
| `dienTich`, `danSo` | Diện tích tự nhiên (km²), quy mô dân số (người). **Khi cập nhật, cập nhật cả 34 địa phương theo cùng một nguồn, cùng thời điểm** để thứ hạng còn đúng |
| `nguonSo` | `'NQ202'` (Nghị quyết 202/2025/QH15) hoặc `'DA'` (bảng số liệu đợt sắp xếp – cần đối chiếu). Có thể đổi nhãn trong `tai-nguyen/js/thong-tin.js` (biến `NHAN`) nếu thêm nguồn mới |
| `loai`, `tenDayDu`, `canCuLoai` | Khi một tỉnh trở thành thành phố trực thuộc Trung ương: đổi `loai: 'Thành phố'`, `tenDayDu: 'Thành phố …'`, ghi văn bản vào `canCuLoai` |
| `tongCapXa` | Tổng số đơn vị cấp xã theo văn bản mới nhất – **chỉ dùng để kiểm tra**; số xã, phường, đặc khu được phần mềm tự đếm từ danh sách cấp xã |
| `sapNhap` | Tên các tỉnh, thành cũ (trước 01/7/2025). Phải viết **giống hệt** cột "tỉnh cũ" trong `don-vi-cap-xa.js`. Mảng rỗng `[]` = không sáp nhập |

Mật độ, thứ hạng, tỉ lệ so với cả nước **không nhập tay** – phần mềm tự tính.
Ngày cập nhật hiển thị trong phần mềm: sửa `VN34.capNhat` ở đầu tệp.

## 2. Sửa danh sách xã, phường, đặc khu – `du-lieu/thong-ke/don-vi-cap-xa.js`

Mỗi đơn vị là một mảng: `["mã","tên","loại","mã tỉnh",diện tích,dân số,"nghị quyết","tỉnh cũ"]`, loại: `X` = xã, `P` = phường, `D` = đặc khu. Ví dụ:

```
["07294","Bố Hạ","P","24",41.32,27517,"1658/NQ-UBTVQH15; 388/NQ-UBTVQH16","Bắc Giang"]
```

- **Xã chuyển thành phường** (ranh giới giữ nguyên): đổi `"X"` thành `"P"`, đổi tên nếu có, thêm số nghị quyết. Rồi sửa `tongCapXa` của tỉnh nếu tổng thay đổi.
- Dùng **Ctrl+F** trong Notepad để tìm theo tên hoặc mã. Không xóa dòng nếu chưa xử lý bản đồ (xem mục 4).
- Diện tích, dân số không có số liệu: ghi `null`.

## 3. Sửa thông tin bổ sung – `du-lieu/thong-ke/dia-li-bo-sung.js`

Sửa trực tiếp các câu `diaHinh`, danh sách `theManh`, `diaDanh`, `quocGia` (biên giới), `giapBien` (`true`/`false`). Các tỉnh tiếp giáp **tự tính** từ bản đồ, không cần nhập.

## 4. Khi ranh giới hành chính thay đổi (gộp, chia, điều chỉnh địa giới)

Ranh giới nằm trong `du-lieu/ban-do/` dưới dạng TopoJSON đã tối giản, không sửa tay được. Cách làm:

1. Chờ nguồn dữ liệu mở cập nhật (bộ *vietnamese-provinces-database* thường cập nhật trong vài tuần sau mỗi nghị quyết, kèm ranh giới GeoJSON lấy từ sapnhap.bando.com.vn).
2. Người biết dùng dòng lệnh chạy `bash cong-cu/dung-lai.sh` (cần Python 3, Node.js, `npm i -g mapshaper`). Tập lệnh tải lại ranh giới 34 tỉnh và 3.321+ xã, danh sách cấp xã, tối giản ranh giới, xác định tỉnh cũ của từng xã và ghi đè các tệp trong `du-lieu/ban-do/` và `du-lieu/thong-ke/don-vi-cap-xa.js`.
3. Sau đó cập nhật `tinh-34.js` (mục 1), mở phần mềm và xem *Kết quả tự kiểm tra*.

Nếu chỉ có xã đổi loại hoặc đổi tên mà ranh giới không đổi, chỉ cần làm mục 2.

## 5. Đổi chữ, màu sắc trên giao diện

- Chữ trên giao diện nằm trong `index.html`; dòng chân trang ở cuối thẻ `<footer>`.
- Màu sắc ở đầu `tai-nguyen/css/app.css` (các biến `--xanh`, `--la`…).
- Sau khi sửa tệp trên bản đưa lên web, đổi tên phiên bản trong `sw.js` (dòng `const BAN = 'vn34-…'`) để máy người dùng tải bản mới.
