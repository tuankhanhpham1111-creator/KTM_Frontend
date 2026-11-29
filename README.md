# SEOUL BITE

Website bán món ăn Hàn Quốc, xây dựng bằng React và TypeScript cho đồ án cuối kỳ môn Lập trình Front-end. Website có khu vực cửa hàng cho khách và khu vực quản trị để quản lý thực đơn, đơn hàng và tài khoản admin.

## Công nghệ

- React, TypeScript và Vite
- React Router DOM cho định tuyến
- Axios và `json-server` cho API demo sản phẩm
- Bootstrap, Tailwind CSS và CSS riêng cho giao diện responsive
- `localStorage` và `sessionStorage` cho dữ liệu demo phía trình duyệt

## Cài đặt và chạy

Yêu cầu Node.js 20.19 trở lên. Cài dependencies:

```bash
npm install
```

Mở hai terminal tại thư mục `seoul-bite`.

Terminal 1 — chạy API:

```bash
npm run api
```

API chạy tại `http://localhost:3001`.

Terminal 2 — chạy website:

```bash
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal, thường là `http://localhost:5173`.

Các lệnh khác:

```bash
npm run build  # Kiểm tra TypeScript và tạo bản build production
npm run lint   # Kiểm tra lỗi và cảnh báo lint
```

## Chức năng cửa hàng

- Trang chủ, trang câu chuyện, thực đơn và chi tiết món ăn.
- Tìm món theo tên, lọc danh mục và sắp xếp thực đơn.
- Thêm món vào thực đơn qua form và API demo.
- Giỏ hàng hỗ trợ tăng/giảm số lượng và xóa món; dữ liệu giỏ hàng lưu trong trình duyệt.
- Checkout yêu cầu khách đăng nhập. Khách có thể thêm món vào giỏ trước khi đăng nhập; khi thanh toán, website đưa khách tới đăng nhập rồi quay lại checkout.
- Checkout kiểm tra họ tên, số điện thoại và địa chỉ. Hiện chỉ hỗ trợ thanh toán khi nhận hàng.
- Khách đăng ký, đăng nhập, chỉnh sửa thông tin, đổi mật khẩu và đăng xuất.
- Tùy chọn “Ghi nhớ đăng nhập” lưu phiên khách lâu dài nếu bật; nếu tắt, phiên chỉ được giữ trong tab hiện tại.
- Menu tài khoản hiển thị mục tài khoản, đổi mật khẩu và đăng xuất khi khách đã đăng nhập.
- Trang `/orders` yêu cầu đăng nhập, chỉ hiện đơn hàng thuộc tài khoản hiện tại và cho phép hủy đơn đang chờ xác nhận.
- Footer chứa thông tin giới thiệu, liên kết, địa chỉ liên hệ và giờ mở cửa.
- Header responsive có menu di động; khi đăng nhập admin, header cửa hàng có nút quay lại trang quản trị.

## Chức năng quản trị

- Đăng nhập admin demo bằng `admin` / `seoulbite123`.
- Trang `/admin` quản lý món ăn: thêm, chỉnh sửa và xóa thông qua API demo.
- Trang `/admin/orders` xem danh sách đơn hàng được lưu trên trình duyệt hiện tại.
- Menu tài khoản admin có trang tài khoản, đổi mật khẩu và đăng xuất.
- Từ trang quản trị có liên kết mở cửa hàng; khi đang ở cửa hàng, admin có thể dùng nút **Trang quản trị** để quay lại.

Mật khẩu admin mới được lưu trong `localStorage` của trình duyệt sau khi đổi. Tài khoản admin và khách hàng chỉ mô phỏng xác thực ở phía front-end, không phải hệ thống bảo mật dùng cho môi trường thật.

## Dữ liệu và giới hạn của bản demo

- Sản phẩm được phục vụ bởi `json-server`; dữ liệu ban đầu nằm trong `db.json`.
- API sản phẩm có `GET /products`, `GET /products/:id`, `POST /products`, `PUT /products/:id` và `DELETE /products/:id`.
- Các lời gọi API sản phẩm nằm trong `src/services/productService.ts`.
- Đơn hàng, tài khoản khách, phiên đăng nhập và giỏ hàng được lưu trong storage của trình duyệt, không lưu trên server. Vì vậy dữ liệu đơn hàng admin xem được chỉ là dữ liệu trên cùng trình duyệt và không đồng bộ giữa thiết bị hoặc người dùng.
- Thông tin tài khoản demo được lưu ở trình duyệt; không dùng cơ chế này cho ứng dụng thật nếu chưa có backend xác thực và phân quyền.
- Thanh toán ví điện tử và thẻ ngân hàng chưa được tích hợp; checkout hiện chỉ ghi nhận lựa chọn thanh toán khi nhận hàng.

## Cấu trúc thư mục

```text
src/
├── components/    # Header, footer, component dùng chung và component admin
├── context/       # Trạng thái xác thực và giỏ hàng
├── data/          # Nhãn và dữ liệu tĩnh
├── hooks/         # Hook dùng chung, ví dụ tải sản phẩm
├── pages/         # Các trang cửa hàng và admin
├── routes/        # Định tuyến ứng dụng
├── services/      # API sản phẩm và service đơn hàng
├── types/         # Các kiểu Product, CartItem, Order, CheckoutForm...
└── utils/         # Hàm định dạng và xử lý dữ liệu dùng chung
```

## Các route chính

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Trang chủ |
| `/menu` | Thực đơn và tìm kiếm món |
| `/menu/:id` | Chi tiết món |
| `/cart` | Giỏ hàng |
| `/checkout` | Thanh toán (yêu cầu đăng nhập) |
| `/orders` | Đơn hàng của khách đang đăng nhập |
| `/account` | Tài khoản khách hàng |
| `/account/password` | Đổi mật khẩu khách hàng |
| `/login` | Đăng nhập và đăng ký khách hàng; admin dùng chung trang đăng nhập |
| `/admin` | Quản lý thực đơn |
| `/admin/orders` | Quản lý đơn hàng demo |
| `/admin/account` | Tài khoản admin |
| `/admin/password` | Đổi mật khẩu admin |

## Kiến thức Front-end áp dụng

- TypeScript interfaces và union types cho sản phẩm, giỏ hàng, đơn hàng, form checkout và vai trò người dùng.
- React function components, props có kiểu, Context, `useState`, `useEffect`, `useMemo` và `useRef`.
- Form controlled, kiểm tra dữ liệu và xử lý sự kiện.
- Tìm kiếm, lọc và sắp xếp danh sách bằng các phương thức mảng.
- Định tuyến và điều hướng với React Router DOM.
- Axios, trạng thái tải/lỗi/rỗng và CRUD sản phẩm qua Web API.
- Bố cục responsive bằng Bootstrap, Tailwind CSS và CSS riêng.
