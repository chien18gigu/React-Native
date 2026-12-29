# StudentApp — Bài 4, Bài tập 3

- **Expo Snack / Link ứng dụng:** https://snack.expo.dev/@a-chien/studentapp
- **Thư viện:** `expo-sqlite`

## Chức năng đã thực hiện
- CSDL 2 bảng `classes` – `students` (khóa ngoại `ON DELETE CASCADE`, truy vấn tham số `?`).
- CRUD lớp học & sinh viên, chặn trùng mã sinh viên, kiểm tra dữ liệu đầu vào.
- Tìm kiếm theo mã/họ tên, lọc theo lớp, sắp xếp theo tên/điểm.
- Thống kê sĩ số và điểm trung bình từng lớp; seed sẵn 3 lớp & 20 sinh viên.

## Code & ảnh thay đổi giao diện
- `db/studentDb.js`: (đoạn code + ảnh kiểm thử trùng mã / khởi động lại)
- `components/ClassManagerModal.js`: (ảnh quản lý lớp & thống kê)
- `components/StudentFormModal.js`: (ảnh form thêm/sửa sinh viên)
- `App.js`: (ảnh danh sách, lọc, sắp xếp, tìm kiếm)
