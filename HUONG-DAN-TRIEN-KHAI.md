# HƯỚNG DẪN TRIỂN KHAI VÀ CHIA SẺ CÔNG KHAI

Phần mềm là một trang web tĩnh (chỉ gồm tệp HTML, CSS, JS), không cần máy chủ riêng, không cần cơ sở dữ liệu. Có 3 cách dùng.

## Cách 1 – Dùng trên máy, không cần mạng
Giải nén `viet-nam-34.zip`, mở `index.html` bằng Chrome hoặc Edge. Chép cả thư mục sang USB để mang sang máy chiếu ở lớp.

## Cách 2 – Đưa lên web miễn phí để có đường dẫn chia sẻ (khuyên dùng)

### Netlify Drop (dễ nhất, không cần dòng lệnh)
1. Vào https://app.netlify.com/drop và đăng nhập (tạo tài khoản miễn phí bằng email hoặc Google – việc tạo tài khoản là của thầy).
2. Kéo **cả thư mục `viet-nam-34`** (thư mục đã giải nén, có `index.html` ở ngay bên trong) thả vào khung trên trang.
3. Chờ khoảng 1 phút, Netlify cấp đường dẫn dạng `https://ten-ngau-nhien.netlify.app`. Có thể đổi tên trong *Site configuration → Change site name*, ví dụ `vietnam34-donglet.netlify.app`.
4. Gửi đường dẫn cho học sinh, đồng nghiệp. Lần sau muốn cập nhật: vào site → *Deploys* → kéo thả thư mục mới.

### GitHub Pages
1. Tạo kho (repository) công khai trên GitHub, tải toàn bộ nội dung thư mục `viet-nam-34` lên (nút *Add file → Upload files*, kéo thả cả thư mục).
2. *Settings → Pages → Build and deployment*: chọn *Deploy from a branch*, nhánh `main`, thư mục `/ (root)` → *Save*.
3. Sau 1–2 phút có đường dẫn `https://<tên-tài-khoản>.github.io/<tên-kho>/`.

### Cloudflare Pages / Vercel
Cũng nhận thư mục tĩnh: tạo dự án mới → *Upload assets* / *Direct upload* → chọn thư mục `viet-nam-34`.

**Dùng ngoại tuyến sau khi tải:** khi mở qua đường dẫn web, phần mềm tự lưu đệm (tệp `sw.js`) toàn bộ mã và bản đồ 34 tỉnh, lần sau mở được cả khi mất mạng trên cùng trình duyệt.

## Cách 3 – Đặt trên website của trường / Violet
- Nếu website cho tải lên thư mục web tĩnh: tải cả thư mục, giữ nguyên cấu trúc, rồi liên kết tới `.../viet-nam-34/index.html`.
- Nếu chỉ cho chèn liên kết hoặc khung (iframe): đưa phần mềm lên Netlify/GitHub Pages trước (cách 2), rồi chèn:
```html
<iframe src="https://<đường-dẫn-của-thầy>/" width="100%" height="900" style="border:0" allowfullscreen></iframe>
```

## Kiểm tra sau khi đưa lên
- Mở đường dẫn trên máy tính và điện thoại; bấm thử vài tỉnh (ví dụ Hà Nội, Khánh Hòa – có khung Quần đảo Trường Sa).
- Vào trang **📚 Nguồn dữ liệu**: mục *Kết quả tự kiểm tra* phải toàn ✅.

## Bản quyền khi chia sẻ
Phần mềm dùng dữ liệu mở có điều kiện ghi nguồn (MIT, CC BY 4.0) – các nguồn đã được ghi trong trang **Nguồn dữ liệu** và tệp `NGUON-DU-LIEU.md`; khi chia sẻ thầy giữ nguyên các ghi chú này.
