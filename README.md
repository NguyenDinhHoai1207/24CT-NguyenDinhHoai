# Ứng Dụng MERN Stack Với Giao Diện Có Thể Chỉnh Sửa (Editable UI App Builder)

Một ứng dụng Full-Stack hiện đại kết hợp **MongoDB, Express.js, React 18, Node.js** và **Tailwind CSS**, cho phép người dùng tùy chỉnh và chỉnh sửa trực tiếp nội dung giao diện trên trình duyệt (Live In-Place Editing) và lưu trữ vào MongoDB.

---

## 🌟 Tính Năng Nổi Bật

1. **Chỉnh Sửa Văn Bản Trực Tiếp (Live In-Place Editing)**:
   - Nhấp chuột trực tiếp vào bất kỳ tiêu đề, đoạn văn, huy hiệu hoặc nút bấm nào để chỉnh sửa nội dung tức thì.
   - Hỗ trợ phím tắt: `Enter` để lưu, `Esc` để hủy.

2. **Thư Viện Khối UI Đa Dạng (Block Library)**:
   - **Hero Banner**: Tiêu đề lớn, nút CTA kép, nhãn nổi bật và ảnh minh họa.
   - **Danh Sách Tính Năng (Features Grid)**: Lưới 3 hoặc 4 cột với biểu tượng phong cách.
   - **Thống Kê Số Liệu (Stats Counter)**: Trình bày số liệu kinh doanh ấn tượng.
   - **Kêu Gọi Hành Động (Call To Action - CTA)**: Khung banner chuyển đổi cao.
   - **Bảng Giá (Pricing Table)**: So sánh các gói dịch vụ, đánh dấu gói phổ biến.
   - **Lời Chứng Thực (Testimonials)**: Trích dẫn khách hàng, avatar và xếp hạng sao.
   - **Form Liên Hệ (Contact Form)**: Biểu mẫu nhập liệu tương tác.
   - **Hỏi Đáp (FAQ Accordion)**: Đóng mở nội dung câu hỏi thường gặp mượt mà.
   - **Chân Trang (Footer)**: Bố cục cột danh mục và bản quyền.

3. **Quản Lý Bố Cục Linh Hoạt**:
   - Thêm khối mới ở bất kỳ vị trí nào trên trang.
   - Đổi thứ tự (Di chuyển lên ⬆️ / xuống ⬇️).
   - Nhân bản (Duplicate) hoặc Xóa khối.
   - Hoàn tác (`Ctrl+Z`) và Làm lại (`Ctrl+Y`).

4. **Bảng Điều Khiển Phong Cách (Property Inspector)**:
   - Tùy chỉnh màu nền (Background), màu chữ (Text Color), màu điểm nhấn (Accent Color).
   - Tùy chỉnh căn lề (Trái / Giữa / Phải) và khoảng cách đệm (Padding).
   - Thêm, sửa, xóa các thẻ phụ bên trong khối.

5. **Xem Trước Đa Kích Thước (Responsive Viewport)**:
   - Chuyển đổi nhanh giữa chế độ xem: **Desktop (100%)**, **Tablet (768px)**, và **Mobile (390px)**.
   - Chế độ **Xem Trước (Preview Mode)** ẩn mọi thanh công cụ để trải nghiệm trang như người dùng thật.

6. **Lưu Trữ MongoDB & Hybrid Fallback**:
   - Tự động kết nối và lưu dữ liệu vào MongoDB qua RESTful API.
   - Khi chưa khởi chạy MongoDB, server tự động chuyển sang chế độ **Hybrid Local Storage** (`server/data/fallback_layouts.json`) giúp ứng dụng luôn chạy 100% không bao giờ gặp lỗi.

7. **Xuất Mã Nguồn HTML & JSON**:
   - Xuất mã HTML + Tailwind độc lập chỉ với 1 click để đưa lên hosting.
   - Xuất và nhập (Import/Export) bố cục JSON.

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Ứng Dụng

### Yêu Cầu Hệ Thống
- Đã cài đặt **Node.js (LTS >= 18.x)** và **npm**.

### Bước 1: Cài đặt Dependencies cho Server và Client

Mở terminal tại thư mục dự án `mern-editable-app`:

```powershell
# Cài đặt cho Backend Server
cd server
npm.cmd install

# Cài đặt cho Frontend Client
cd ../client
npm.cmd install
```

### Bước 2: Khởi Chạy Ứng Dụng

**Terminal 1: Khởi chạy Backend Server (Port 5000)**
```powershell
cd server
npm.cmd run dev
```
*Server API sẽ chạy tại: `http://localhost:5000`*

**Terminal 2: Khởi chạy Frontend React App (Port 5173)**
```powershell
cd client
npm.cmd run dev
```
*Mở trình duyệt truy cập: `http://localhost:5173`*

---

## 📂 Cấu Trúc Dự Án

```text
mern-editable-app/
├── client/                     # Frontend React 18 + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/         # Toolbar, Canvas, BlockRenderer, PropertyPanel, EditableText,...
│   │   ├── data/               # defaultBlocks.js (Mẫu giao diện và bảng màu)
│   │   ├── services/           # api.js (Giao tiếp REST API với Backend)
│   │   ├── App.jsx             # State quản lý toàn bộ trang và lịch sử Undo/Redo
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                     # Backend Node.js + Express + Mongoose
│   ├── data/                   # fallback_layouts.json (Bộ nhớ dự phòng khi offline)
│   ├── src/
│   │   ├── config/             # db.js (Kết nối MongoDB)
│   │   ├── controllers/        # layoutController.js (Logic CRUD)
│   │   ├── models/             # Layout.js (Mongoose Schema)
│   │   ├── routes/             # layoutRoutes.js (API Endpoints)
│   │   └── server.js           # Express App Entry
│   ├── package.json
│   └── .env
└── README.md
```

---

## 📡 Danh Sách API Endpoints

| Phương Thức | Endpoint | Mô Tả |
|---|---|---|
| `GET` | `/api/layouts/current` | Lấy dữ liệu bố cục trang hiện tại |
| `POST` | `/api/layouts` | Lưu/cập nhật bố cục trang vào MongoDB |
| `POST` | `/api/layouts/reset` | Khôi phục giao diện về trạng thái mẫu ban đầu |
| `GET` | `/api/layouts/health` | Kiểm tra trạng thái máy chủ và kết nối cơ sở dữ liệu |
