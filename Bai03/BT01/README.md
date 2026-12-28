# Bài tập 1: Ứng dụng xác nhận thao tác (`AllertApp`)

- **Tên bài nộp Expo:** `AllertApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/allertapp

## 1. Chức năng đã thực hiện
- Giao diện có tiêu đề và 3 nút: **Lưu thông tin**, **Xóa dữ liệu**, **Thoát**.
- Nhấn **Lưu thông tin**: hiển thị thông báo thành công và cập nhật kết quả trên giao diện.
- Nhấn **Xóa dữ liệu**: hiển thị hộp thoại xác nhận (**Đồng ý** / **Hủy bỏ**) và cập nhật lựa chọn.
- Nhấn **Thoát**: hiển thị hộp thoại xác nhận kết thúc phiên làm việc và cập nhật lựa chọn.

## 2. Thành phần & thay đổi giao diện
- `components/ActionButtons.js`: chứa 3 nút điều khiển chính.
- `components/ResultBanner.js`: cập nhật `status`, `message` và `timestamp` sau mỗi lựa chọn.
- `App.js`: điều phối `Alert.alert` (kèm fallback `window.confirm`/`window.alert` trên Web).

### Ảnh minh họa trạng thái
- Giao diện ban đầu: `![Initial](./images/initial.png)`
- Sau khi nhấn Lưu thông tin: `![Save](./images/save.png)`
- Hộp thoại xác nhận Xóa dữ liệu: `![Delete Confirm](./images/delete-confirm.png)`
- Hộp thoại xác nhận Thoát: `![Exit Confirm](./images/exit-confirm.png)`
