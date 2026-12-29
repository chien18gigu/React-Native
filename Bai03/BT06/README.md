# OfflineNoteApp — Bài tập 6: Xây dựng ứng dụng quản lý ghi chú Offline

- **Tên bài nộp trên Expo:** `OfflineNoteApp`
- **Link Expo Snack:** https://snack.expo.dev/@a-chien/offlinenoteapp

## API đã sử dụng
- `AsyncStorage`: lưu danh sách ghi chú offline và bản nháp đang soạn.
- `AppState`: tự động lưu bản nháp khi ứng dụng chuyển xuống `background`/`inactive`.
- `Clipboard`: sao chép nội dung ghi chú và dán nội dung từ Clipboard.
- `Keyboard`: ẩn bàn phím (`Keyboard.dismiss()`) sau khi lưu ghi chú.
- `PanResponder`: vuốt trái để xóa, vuốt phải để đánh dấu ghi chú quan trọng.
- `Alert`: hộp thoại xác nhận trước khi xóa ghi chú.

## Hình ảnh thay đổi giao diện
1. Soạn ghi chú & phân loại: `![Editor](./assets/editor.png)`
2. Vuốt phải đánh dấu quan trọng / vuốt trái xác nhận xóa: `![Swipe](./assets/swipe.png)`
3. Khôi phục bản nháp sau khi chuyển nền & mở lại: `![Draft](./assets/draft.png)`
