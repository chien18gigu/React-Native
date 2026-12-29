# GPSApp — Bài tập 7: Ứng dụng nhật ký hành trình GPS

- **Tên bài nộp trên Expo:** `GPSApp`
- **Link Expo Snack:** https://snack.expo.dev/@a-chien/gpsapp

## API đã sử dụng
- `expo-location`: xin quyền vị trí foreground và theo dõi tọa độ khi ứng dụng hoạt động.
- `AsyncStorage`: lưu và khôi phục lịch sử hành trình.
- `AppState`: tạm dừng/tiếp tục watcher khi chuyển background/foreground và hủy listener khi unmount.
- `Clipboard`: sao chép thông tin hành trình để chia sẻ.
- `Alert`: thông báo từ chối quyền vị trí và xác nhận xóa lịch sử.

## Hình ảnh thay đổi giao diện
1. Màn hình cảnh báo khi từ chối quyền vị trí: `![Denied](./assets/denied.png)`
2. Đang ghi nhận tọa độ, độ chính xác & quãng đường: `![Tracking](./assets/tracking.png)`
3. Lịch sử hành trình & sao chép chia sẻ: `![History](./assets/history.png)`
