# Bài tập 4: Xây dựng ứng dụng nhiều màn hình (`MultiScreenApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `MultiScreenApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/-multiscreenapp

## 1. Màn hình & Điều hướng
- `HomeScreen`: Trang chủ chào mừng, nút mở nhanh danh sách.
- `ListScreen`: Danh sách mục hiển thị bằng `FlatList`, chạm để mở chi tiết.
- `DetailScreen`: Hiển thị chi tiết mục đã chọn, có nút quay lại (`← Quay lại` / `← Quay lại danh sách`).
- `ProfileScreen`: Thông tin cá nhân trên tab `Cá nhân`.
- **Ghi chú kỹ thuật:** Bản chạy trực tiếp trên Expo Snack Web dùng điều hướng Tab + Stack nội bộ để tránh lỗi resolve gói native của React Navigation; dưới đây là cấu trúc tham chiếu theo React Navigation (Stack + Bottom Tabs).

## 2. Ảnh thay đổi giao diện
- `HomeScreen`: `![HomeScreen](./images/home.png)`
- `ListScreen`: `![ListScreen](./images/list.png)`
- `DetailScreen`: `![DetailScreen](./images/detail.png)`
- `ProfileScreen`: `![ProfileScreen](./images/profile.png)`
