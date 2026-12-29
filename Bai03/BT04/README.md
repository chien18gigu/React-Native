# ProfileApp — Bài tập 4: Ứng dụng hồ sơ cá nhân

- **Môn:** React Native (Bài 3: Sử dụng API — AsyncStorage)
- **Tên bài nộp trên Expo:** `ProfileApp`
- **Link Expo Snack:** https://snack.expo.dev/@a-chien/profileapp

## Chức năng đã thực hiện
- Nhập mã sinh viên, họ tên, lớp, email và sở thích.
- Kiểm tra dữ liệu bắt buộc và định dạng email trước khi lưu.
- Lưu, tự động đọc khi mở lại ứng dụng, cập nhật và xóa hồ sơ bằng `AsyncStorage`.
- Hiển thị hộp thoại xác nhận trước khi xóa (`Alert.alert` trên mobile, `window.confirm` trên web).

## Mã nguồn chính
- `storage/profileStorage.js`
- `components/ProfileForm.js`
- `components/ProfileCard.js`
- `App.js`

## Hình ảnh sự thay đổi giao diện
1. Trạng thái trống / báo lỗi validate: `![Validate](./assets/validate.png)`
2. Đã lưu & hiển thị thẻ hồ sơ sau khi reload: `![Saved](./assets/saved.png)`
3. Hộp thoại xác nhận trước khi xóa: `![Confirm Delete](./assets/confirm-delete.png)`
