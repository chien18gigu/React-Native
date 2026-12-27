# Bài tập 5: Thiết kế giao diện có hiệu ứng động (`AnimateApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `AnimateApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/animateapp

## 1. Các component đã tách
- `ProgressCard`: Hiển thị tiến độ mục tiêu và thanh tiến độ chạy mượt bằng `Animated.timing`.
- `ActionButton`: Nút bắt đầu / tăng tiến độ có hiệu ứng phóng to (`scale`) khi nhấn bằng `Animated.spring`.
- `AnimatedMessage`: Thông báo hoàn thành xuất hiện, phóng to và trượt lên bằng `Animated.parallel`.

## 2. Mã nguồn & Ảnh thay đổi giao diện
- Trạng thái ban đầu (0%): `![Start](./images/state-0.png)`
- Đang rèn luyện (25%–75%, nút phóng to): `![In Progress](./images/state-progress.png)`
- Hoàn thành (100%, banner xuất hiện): `![Completed](./images/state-completed.png)`
