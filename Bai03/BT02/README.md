# Bài tập 2: Ứng dụng sao chép văn bản (`ClipboardApp`)

- **Tên bài nộp Expo:** `ClipboardApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/clipboardapp

## 1. Chức năng đã thực hiện
- Ô nhập văn bản nhiều dòng (`TextInput`) có hiển thị số ký tự (`inputText.length`).
- Kiểm tra rỗng/khoảng trắng khi nhấn **Sao chép** và hiển thị thông báo lỗi.
- Tự động ẩn bàn phím bằng `Keyboard.dismiss()` sau khi sao chép thành công.
- Nút **Dán** lấy dữ liệu từ `expo-clipboard` và hiển thị lên khung kết quả.
- Nút **Xóa** đặt lại nội dung nhập, nội dung dán và trạng thái lỗi.

## 2. Thành phần & thay đổi giao diện
- `components/ClipboardControls.js`: 3 nút **Sao chép**, **Dán**, **Xóa**.
- `components/ClipboardResult.js`: hiển thị `pastedText` và `statusText`.
- `App.js`: quản lý `inputText`, `pastedText`, `statusText`, `errorText` và gọi `Clipboard` API.

### Ảnh minh họa trạng thái
- Giao diện ban đầu: `![Initial](./images/initial.png)`
- Cảnh báo khi chưa nhập nội dung: `![Empty Warning](./images/empty-warning.png)`
- Sau khi sao chép & ẩn bàn phím: `![Copied](./images/copied.png)`
- Sau khi dán từ Clipboard: `![Pasted](./images/pasted.png)`
