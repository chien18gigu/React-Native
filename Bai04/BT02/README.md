# NotebookApp — Bài 4, Bài tập 2

- **Expo Snack / Link ứng dụng:** https://snack.expo.dev/@a-chien/notebookapp
- **Thư viện:** `expo-file-system`

## Chức năng đã thực hiện
- Thêm, sửa, xóa, tìm kiếm ghi chú (mã, tiêu đề, nội dung, danh mục, ngày cập nhật).
- Hiển thị danh sách bằng `FlatList` và thống kê số lượng theo danh mục.
- Lưu/đọc `notes.json`, xử lý tệp không tồn tại hoặc JSON lỗi.
- Sao lưu vào thư mục `backups/` và khôi phục dữ liệu.

## Code & ảnh thay đổi giao diện
- `storage/notesFileStorage.js`: (đoạn code + ảnh kiểm thử)
- `components/CategorySummaryBar.js`: (ảnh đếm theo danh mục & lọc)
- `components/NoteFormModal.js`: (ảnh form thêm/sửa)
- `App.js`: (ảnh 10 ghi chú, sau khi sao lưu, sau khi xóa hết, sau khi khôi phục)
