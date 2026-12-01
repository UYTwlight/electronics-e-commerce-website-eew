# Demo Electronics E-commerce Website (EEW)

## Khởi động

Tại thư mục gốc, chạy `npm ci`, `npm run setup`, `npm run demo`. Khi terminal thông báo Vite sẵn sàng và MongoDB đã kết nối, mở `http://localhost:5173`.

## Kịch bản trình diễn

1. **Trang chủ:** xem banner, danh mục, Top Products và Latest Products. Dữ liệu sản phẩm được lấy từ API Express.
2. **Danh sách:** vào `/shop/listing`, tìm `EEW`, lọc theo Phone hoặc Laptop, thử sắp xếp giá.
3. **Chi tiết:** chọn một sản phẩm để xem ảnh, giá, tồn kho và thông số Warranty.
4. **Đăng nhập:** mở `/user/login`, username `demo`, password `EewDemo123!`.
5. **Giỏ hàng:** mở lại sản phẩm, thêm 1 sản phẩm vào giỏ, mở `/shop/cart`, kiểm tra số lượng và tổng giá.
6. **Quản trị:** đăng xuất; đăng nhập `admin` với cùng mật khẩu, mở `/admin/dashboard` và `/admin/products/view` để xem danh sách quản lý.

Checkout, email, OAuth và tải ảnh lên cloud nằm trong mã nguồn nhưng không thuộc luồng dịch vụ ngoài đã được xác minh. Không nhập dữ liệu cá nhân hoặc thanh toán thật trong buổi demo.

## Dữ liệu mẫu

- 10 sản phẩm giả định thuộc Phone, Laptop, Camera, Television và Watch.
- Ảnh danh mục được lấy từ assets gốc trong project, không phụ thuộc link Firebase cũ.
- Mỗi sản phẩm có thông số Warranty mẫu.
- Khởi động lại demo sẽ tạo database mới; giỏ hàng và thay đổi trong phiên cũ không được lưu.
- Dashboard có thể hiển thị doanh thu/đơn hàng bằng 0 vì seed không tạo đơn hàng giả.

## Chụp ảnh README

Giữ demo đang chạy, mở terminal thứ hai:

```bash
npx playwright install chromium
npm run screenshots
```

Ảnh chụp thực tế lưu ở `docs/images/home.png`, `products.png`, `login.png` và `admin-products.png`. Script chạy Chromium, mở từng trang, chờ dữ liệu/ảnh tải rồi chụp toàn trang; ảnh quản trị được chụp sau khi đăng nhập admin qua giao diện. Nếu đổi giao diện hoặc dữ liệu, chạy lại script và commit các ảnh mới.

## Xử lý lỗi

| Hiện tượng | Cách xử lý |
| --- | --- |
| Tải MongoDB lâu ở lần đầu | Chờ tải hoàn tất; kiểm tra Internet, proxy/firewall nếu tải thất bại |
| Cổng 5000 hoặc 5173 đang dùng | Dừng phiên EEW cũ hoặc ứng dụng đang dùng cổng, rồi chạy lại |
| API không kết nối | Kiểm tra `/api/health`; giữ backend chạy; frontend `.env` dùng `/api` |
| Database không kết nối ở chế độ dev | Kiểm tra MongoDB local/Atlas, URI và IP allowlist |
| Login không tồn tại | Dùng `npm run demo`; database dev trống không tự có tài khoản demo |
| Upload ảnh không chạy | Cấu hình Firebase Storage và quyền truy cập; không cần chức năng này để xem demo |
| Đổi biến `VITE_*` chưa có hiệu lực | Khởi động lại Vite; nếu production, build lại frontend |
