# Kiểm tra và giới hạn

## Thay đổi khi hợp nhất

- Gộp frontend/backend vào cùng repository và thêm lệnh setup, dev, build, start ở thư mục gốc.
- Chuẩn hóa API về `/api`, dùng Vite proxy khi development và Express static khi chạy bản build.
- Sửa URL category-typicals bị lặp backend URL, khoảng trắng trong delete-cart và URL product-details sai.
- Chuẩn hóa đường dẫn import theo tên file thực để tránh lỗi hoa/thường trên Linux; bỏ import Node `path` khỏi mã trình duyệt.
- Bổ sung `.env.example`, tự sinh JWT secret local, tạo thư mục upload tạm và chuyển cấu hình Firebase sang biến môi trường.
- Thêm kiểm tra admin phía server cho nhóm `/api/admin` (trừ ba GET công khai dùng cho storefront).
- JWT đăng nhập cơ bản chỉ lưu ID/vai trò; middleware đọc lại user để kiểm tra tài khoản bị ban. Phản hồi đăng nhập/status không trả password hash.
- Thêm MongoDB demo riêng, seed có thể chạy lại và từ chối database khác tên `eew_demo`.
- Cập nhật dependencies tương thích trong phạm vi phiên bản để xử lý lỗi JWT khi chạy Node 26 và giảm các cảnh báo audit ban đầu.

## Kiểm chứng

Đã kiểm tra local trên Windows với Node.js 26.13.0:

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run setup` | Tạo cấu hình và cài dependencies thành công |
| `npm run demo` | MongoDB thật, seed và frontend/backend chạy được |
| `npm run build` | Build Vite thành công |
| Bản build qua Express | `/shop/listing` trả HTML ứng dụng ở cổng 5000 và `/api/health` trả database connected |
| `npm test` | Pass luồng health, catalog, chi tiết, login/status, thêm/xóa giỏ hàng, danh mục và chặn quyền quản trị |
| `npm run screenshots` | Ảnh trang chủ, danh sách, login và quản trị; kiểm tra lỗi JavaScript trình duyệt |
| Đăng nhập admin qua trình duyệt | Đến trang quản trị và tải danh sách sản phẩm thành công |

Mẫu GitHub Actions ở docs/ci/github-actions.yml có thể kiểm tra lại build và API integration trên Ubuntu/Node 22. Workflow chưa kích hoạt: GitHub từ chối push file .github/workflows/ci.yml do OAuth credential thiếu scope workflow. Đây là kiểm tra tích hợp cho luồng chính, không bao phủ toàn bộ hệ thống.

## Phần cần kiểm tra thêm trước production

- Checkout/đặt hàng, vòng đời đơn hàng, phân quyền theo chủ sở hữu tài nguyên, quản lý nhân viên, doanh thu và toàn bộ CRUD chưa có bộ kiểm thử đầy đủ.
- Google OAuth, Firebase Storage và gửi email chưa được thử với tài khoản dịch vụ thật. Chế độ demo không cần các dịch vụ này.
- Không có luồng cổng thanh toán trực tuyến được xác minh.
- Seed không tạo đơn hàng, review hoặc doanh thu giả. Số liệu dashboard có thể bằng 0.
- Một số trang còn nội dung tiếng Anh/thông tin cửa hàng từ giao diện gốc.
- API addressRoute cũ không được mount; các API địa chỉ đang dùng nằm trong users routes.
- Build có cảnh báo bundle JavaScript lớn và ảnh banner/slide gốc có kích thước lớn; cần tối ưu khi triển khai thật.
- Không phải một cuộc audit bảo mật hoàn chỉnh. Chưa bổ sung rate limit, kiểm thử bảo mật hoặc kiểm tra mọi thao tác trên mọi tài nguyên.
- Thư mục migrations giữ dữ liệu lịch sử, không tự chạy. Migration cũ có rollback xóa collections; dùng scripts/seed-demo.js cho demo mới.

## Dependency audit

Sau cập nhật tương thích, `npm audit` còn báo **7 cảnh báo ở frontend** (3 moderate, 3 high, 1 critical) và **5 high ở backend** tại thời điểm kiểm tra. Frontend gồm Swiper, Zod và dependency của công cụ build; backend gồm Firebase/Firestore/gRPC và Nodemailer. Không dùng `npm audit fix --force` vì có thể đổi major version và cần kiểm thử riêng các luồng tích hợp.

Không coi bản demo này đã sẵn sàng tiếp nhận dữ liệu khách hàng hoặc giao dịch thật. Có thể chạy lại `npm audit` trong từng thư mục để xem trạng thái hiện tại.
