# ReactJS — Bài Tập Đặt Vé Xem Phim (Redux Toolkit)

Bài tập thực hành **React + Redux Toolkit (Action Creator)** — xây dựng ứng dụng đặt vé xem phim cho phép chọn ghế trực quan trên sơ đồ rạp, quản lý danh sách ghế đang chọn, tính tổng tiền tự động và xác nhận đặt vé.

## Cấu trúc thư mục

```text
React-Buổi_6-BaiTapDatVe/
├── public/
│   └── images/
│       └── bgmovie.jpg           # Ảnh nền chủ đề rạp phim
├── src/
│   ├── booking-seat/
│   │   ├── booking.css           # Style nền, hiệu ứng màn hình chiếu & ghế
│   │   ├── cart.jsx              # Bảng ghế đang chọn, tổng tiền, xác nhận & lịch sử vé
│   │   ├── data.json             # Dữ liệu sơ đồ ghế (A–J × 1–12)
│   │   ├── index.jsx             # Bố cục chính & thống kê trạng thái ghế
│   │   ├── list-seat.jsx         # Màn hình chiếu, sơ đồ ghế & chú thích
│   │   ├── seat.jsx              # Component từng nút ghế đồng bộ theo Redux
│   │   └── slice.js              # Redux Toolkit slice & các action creator
│   ├── store/
│   │   └── index.js              # Khởi tạo Redux store (configureStore)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Chức năng chính

- Hiển thị sơ đồ **120 ghế** (`A–J`, mỗi hàng `1–12`) chia 2 dãy có lối đi giữa, căn chỉnh rõ ràng kèm màn hình chiếu và chú thích 3 trạng thái: **Ghế chưa đặt**, **Ghế đang chọn**, **Ghế đã đặt**.
- Thống kê trực tiếp số ghế **Còn trống**, **Đang chọn**, **Đã đặt** ở phần header (tự động căn giữa khi thu nhỏ màn hình).
- Chọn hoặc bỏ chọn ghế ngay trên sơ đồ; ghế đã đặt (`daDat: true`) bị vô hiệu hóa không thể chọn lại.
- Đồng bộ trạng thái ghế **duy nhất từ Redux store (`listCart`)**: hủy ghế từ bảng danh sách bên phải sẽ tự động cập nhật màu ghế tương ứng trên sơ đồ.
- Hỗ trợ **Bỏ chọn tất cả**, nhập **Họ tên khách hàng** (không bắt buộc), tính **Tổng tiền** tự động (`75.000 đ / ghế`).
- **Xác nhận đặt vé**: cập nhật ghế sang trạng thái đã đặt (`daDat: true`), hiển thị thông báo thành công và lưu vào mục **Vé đã xác nhận** trong phiên.

## Tổ chức Redux (`src/booking-seat/slice.js`)

| State | Ý nghĩa |
| --- | --- |
| `listSeat` | Danh sách hàng ghế và trạng thái đặt (`daDat`) từ `data.json` |
| `listCart` | Danh sách ghế người dùng đang chọn |
| `customerName` | Tên khách hàng nhập vào |
| `bookingHistory` | Lịch sử các lần xác nhận đặt vé thành công |
| `lastNotice` | Thông báo kết quả sau khi xác nhận đặt vé |

**Action creators:**

- `onSelectSeat(seat)` — Chọn hoặc bỏ chọn một ghế.
- `onRemoveSeat(soGhe)` — Hủy một ghế từ bảng danh sách ghế đang chọn.
- `onClearSelection()` — Bỏ chọn tất cả ghế đang chọn.
- `onSetCustomerName(name)` — Cập nhật tên khách hàng.
- `onConfirmBooking()` — Xác nhận đặt các ghế đang chọn và lưu lịch sử.
- `onDismissNotice()` — Đóng thông báo kết quả.

## Lưu ý dữ liệu mẫu

- File `src/booking-seat/data.json` được lấy từ bộ tài nguyên `video27_dat_ve_phim/danhSachGhe.json`.
- Hai ghế **`A11`** và **`A12`** được đánh dấu sẵn `"daDat": true` trong dữ liệu mẫu gốc; các ghế còn lại (`118` ghế) có `"daDat": false` và `"gia": 75000`.
- Trên màn hình điện thoại hẹp, sơ đồ ghế hỗ trợ cuộn ngang bên trong khung để không vỡ bố cục.

## Công nghệ sử dụng

- **React 19**
- **Redux Toolkit 2 & React Redux 9**
- **Tailwind CSS v4**
- **Vite 8**

## Cài đặt & Chạy dự án

```bash
# Cài đặt các gói phụ thuộc
npm install

# Chạy môi trường phát triển (dev server)
npm run dev

