# DeviceStateApp — Bài tập 5: Ứng dụng giám sát trạng thái thiết bị

- **Tên bài nộp trên Expo:** `DeviceStateApp`
- **Link Expo Snack:** https://snack.expo.dev/@a-chien/appstate

## Nội dung thực hiện
- Hiển thị trạng thái hoạt động hiện tại (`AppState`).
- Hiển thị trạng thái mạng & loại kết nối (màu xanh khi có mạng, màu đỏ khi mất mạng).
- Ghi nhận thời điểm chuyển sang background và quay lại foreground.
- Hiển thị lịch sử 5 sự kiện gần nhất (`.slice(0, 5)`).
- Hủy listener (`appStateSubscription.remove()` và `unsubscribeNet()`) trong cleanup của `useEffect`.

## Hình ảnh thay đổi giao diện
1. Trạng thái có mạng (màu xanh): `![Online](./assets/online.png)`
2. Trạng thái mất mạng (màu đỏ): `![Offline](./assets/offline.png)`
3. Lịch sử 5 sự kiện sau khi chuyển background/foreground: `![History](./assets/history.png)`
