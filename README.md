# Electronics E-commerce Website (EEW)

Website thương mại điện tử bán thiết bị điện tử, gồm **React frontend** và **Express backend** trong một repository. Dự án được phát triển bởi **[UYTwlight](https://github.com/UYTwlight)**, bao gồm giao diện khách hàng, trang quản trị, API và demo có thể chạy lại.

## Ảnh trang web demo

Ảnh chụp trình duyệt khi chạy frontend với API Express và dữ liệu MongoDB demo thật. Sản phẩm, giá và tài khoản mẫu chỉ phục vụ trình diễn; ảnh sản phẩm là ảnh minh họa danh mục có sẵn trong mã nguồn.

### Trang chủ

![EEW - Trang chủ](docs/images/home.png)

### Danh sách sản phẩm

![EEW - Danh sách sản phẩm](docs/images/products.png)

### Đăng nhập

![EEW - Đăng nhập](docs/images/login.png)

### Quản trị sản phẩm

![EEW - Quản trị sản phẩm](docs/images/admin-products.png)

Repository cung cấp **demo chạy local và ảnh minh họa**. Chưa có bản website được triển khai công khai; GitHub lưu mã nguồn, không tự chạy backend Node.js/MongoDB.

## Chức năng

| Khu vực | Chức năng trong mã nguồn |
| --- | --- |
| Khách hàng | Xem, tìm kiếm, lọc sản phẩm theo danh mục/thương hiệu/giá; xem chi tiết và đánh giá |
| Tài khoản | Đăng ký, đăng nhập bằng cookie JWT; hồ sơ, địa chỉ và đổi mật khẩu |
| Mua hàng | Giỏ hàng, checkout, đặt hàng và lịch sử đơn hàng |
| Quản trị | Quản lý sản phẩm, danh mục, thương hiệu, khách hàng, nhân viên, đơn hàng và thống kê |
| Tích hợp tùy chọn | Firebase Storage, Google OAuth, email khôi phục mật khẩu |

Danh sách trên mô tả phạm vi mã nguồn; xem [kết quả kiểm tra và giới hạn](docs/VERIFICATION.md) để biết phần nào đã được kiểm thử.

## Công nghệ và kiến trúc

- Frontend: React 18, Vite 6, Redux Toolkit, React Router, Tailwind CSS, Radix UI, Chart.js, Axios.
- Backend: Node.js, Express 4, Mongoose, MongoDB, bcryptjs, JWT, Multer.
- Demo: MongoDB Memory Server chạy MongoDB thật trong tiến trình riêng; không dùng API giả.
- Kiểm tra: Node test runner, Playwright chụp ảnh trình duyệt, mẫu GitHub Actions.

```text
Trình duyệt :5173
    → Vite proxy /api/*
    → Express :5000/api/*
    → MongoDB
```

```text
.
├── frontend/            # React, giao diện khách hàng và quản trị
├── backend/             # API, models, services và routes
│   ├── scripts/         # Seed dữ liệu demo
│   └── .env.example     # Mẫu cấu hình backend
├── scripts/             # Setup, chạy đồng thời và chụp ảnh
├── tests/               # Kiểm tra tích hợp qua Vite proxy
├── docs/                # Demo, kết quả kiểm tra, screenshots
└── docs/ci/             # Mẫu workflow build và kiểm tra tích hợp
```

## Chạy nhanh demo

Yêu cầu **Node.js 22 trở lên**, npm và kết nối Internet khi cài lần đầu. Không cần cài MongoDB hoặc Docker cho chế độ này.

```bash
git clone https://github.com/UYTwlight/electronics-e-commerce-website-eew.git
cd electronics-e-commerce-website-eew
npm ci
npm run setup
npm run demo
```

Mở [http://localhost:5173](http://localhost:5173). Kiểm tra API tại [http://localhost:5173/api/health](http://localhost:5173/api/health).

Lần đầu MongoDB Memory Server tải MongoDB về máy nên có thể mất vài phút. Demo tạo 10 sản phẩm, 5 danh mục, 4 thương hiệu và hai tài khoản:

| Vai trò | Username | Mật khẩu |
| --- | --- | --- |
| Khách hàng | `demo` | `EewDemo123!` |
| Quản trị | `admin` | `EewDemo123!` |

Đăng nhập tại `/user/login`. Sau khi đăng nhập admin, mở `/admin/dashboard`. Dừng bằng `Ctrl+C`; dữ liệu demo bị xóa khi MongoDB tạm dừng và được tạo lại ở lần chạy tiếp theo. Tài khoản công khai này chỉ được seed vào database có tên `eew_demo`.

Xem [kịch bản demo từng bước](docs/DEMO.md).

## Chạy với MongoDB của bạn

1. Chạy `npm ci` và `npm run setup` như trên. Setup tạo `.env` nếu chưa có, sinh JWT secret ngẫu nhiên và cài dependencies của hai thư mục.
2. Cài MongoDB local hoặc tạo database MongoDB Atlas.
3. Sửa `backend/.env`: đặt `MONGODB_URI` đến database của bạn, kiểm tra `PORT=5000` và `FRONTEND_BASE_URL=http://localhost:5173`.
4. Giữ `frontend/.env` với `VITE_APP_BACKEND_BASE_URL=/api`.
5. Chạy `npm run dev`. Database mới chưa có sản phẩm; thêm bằng tài khoản quản trị được cấp trong database của bạn.

Nếu muốn lưu dữ liệu mẫu trong MongoDB riêng, dùng database **`eew_demo`** rồi chạy `npm run seed:demo`. Seed dùng upsert, không xóa collections và không ghi đè các bản ghi mẫu đã tồn tại. Không dùng tài khoản demo trên môi trường public.

Không commit file `.env`, khóa riêng hoặc mật khẩu dịch vụ. Các mẫu cấu hình đầy đủ ở [backend/.env.example](backend/.env.example) và [frontend/.env.example](frontend/.env.example).

## Lệnh thường dùng

| Lệnh ở thư mục gốc | Mục đích |
| --- | --- |
| `npm run setup` | Tạo cấu hình và cài frontend/backend |
| `npm run demo` | Chạy website + API + MongoDB tạm và seed |
| `npm run dev` | Chạy frontend/backend với MongoDB đã cấu hình |
| `npm run seed:demo` | Thêm mẫu vào database `eew_demo` |
| `npm run build` | Build frontend vào `frontend/dist` |
| `npm start` | Chạy Express, phục vụ cả frontend đã build |
| `npm test` | Kiểm tra tích hợp; cần demo đang chạy |
| `npm run screenshots` | Chụp lại ảnh; cần demo và Playwright Chromium |

Để chụp lại ảnh: chạy `npx playwright install chromium` một lần, giữ `npm run demo` trong terminal thứ nhất, rồi chạy `npm run screenshots` trong terminal thứ hai.

## API chính

Tất cả API có tiền tố `/api`. Trong development frontend gọi `/api` qua Vite proxy; khi build, Express phục vụ cả frontend và API trên cùng origin.

| Nhóm | Ví dụ |
| --- | --- |
| Health | `GET /api/health` |
| Sản phẩm | `GET /api/products/get`, `GET /api/products/get-by-id/:id` |
| Chi tiết | `GET /api/product-details/get/:id` |
| Tài khoản | `POST /api/users/register`, `POST /api/users/login`, `GET /api/users/status` |
| Giỏ hàng | `GET /api/carts/get`, `POST /api/carts/add`, `DELETE /api/carts/delete-cart` |
| Quản trị | `/api/admin/products`, `/api/admin/categories`, `/api/admin/orders`, … |

Các API quản trị yêu cầu đăng nhập admin, trừ ba API GET công khai dùng cho storefront: `/admin/categories/all`, `/admin/brands/all`, `/admin/products/top-sales`.

## Build và triển khai

```bash
npm ci
npm run setup
npm run build
npm start
```

Sau khi cấu hình MongoDB, mở `http://localhost:5000`. Express phục vụ `frontend/dist` và xử lý refresh các đường dẫn React Router. Đặt `MONGODB_URI`, `JWT_PRIVATE_KEY`, `FRONTEND_BASE_URL` và các biến cần thiết trong môi trường hosting; dùng Node hosting hỗ trợ tiến trình chạy lâu dài và HTTPS. Cần cài devDependencies để build Vite; có thể bỏ chúng sau bước build.

Không dùng `npm run demo` làm server production. Firebase upload, Google OAuth và email cần credentials riêng; chưa được kiểm tra với dịch vụ thật. Không có tích hợp thanh toán trực tuyến đã xác minh. Trước khi dùng bán hàng thật, cần kiểm tra thêm phân quyền tài nguyên, checkout, bảo mật và dependencies theo [ghi chú kiểm tra](docs/VERIFICATION.md).

## Mẫu CI

File [docs/ci/github-actions.yml](docs/ci/github-actions.yml) cung cấp workflow build và integration test trên Ubuntu/Node 22. Workflow chưa được kích hoạt vì credential GitHub dùng để push không có quyền `workflow`. Để bật CI, thêm file này thành `.github/workflows/ci.yml` bằng GitHub web hoặc credential có quyền phù hợp.

## Tác giả và nguồn dự án

**Tác giả: [UYTwlight](https://github.com/UYTwlight).**

Electronics E-commerce Website (EEW) là dự án của UYTwlight. Repository này là nơi lưu trữ mã nguồn frontend, backend, tài liệu và ảnh demo của dự án.
