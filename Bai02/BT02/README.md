# Bài tập 2: Thiết kế trang chủ ứng dụng học tập (`LearningApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `LearningApp`
- **Link ứng dụng Expo (Snack):** (https://snack.expo.dev/@a-chien/learningapp)

## 1. Cấu trúc component
- `Header`: Hiển thị lời chào, tên ứng dụng `LearningApp`, avatar chữ cái và thẻ thông tin sinh viên.
- `StatCard`: Thẻ thống kê tái sử dụng (số môn đang học, hoàn thành, tín chỉ) với viền màu nhấn.
- `CourseCard`: Thẻ môn học hiển thị tên môn, giảng viên, tag trạng thái, thanh tiến độ và xử lý chọn môn.
- `BottomMenu`: Thanh điều hướng giả lập cố định cuối màn hình (`Trang chủ`, `Khóa học`, `Tiến độ`, `Hồ sơ`).
- `Home` (`App.js`): Kết hợp các component trên bằng `SafeAreaView`, `ScrollView` và quản lý state `activeTab`, `selectedCourse`.

## 2. Mã nguồn & Lịch sử thay đổi giao diện

### 2.1. `Header`
- **Thay đổi giao diện:** Bổ sung nền xanh `#1d4ed8`, bo góc dưới `24px`, tách khu vực avatar và thẻ thông tin sinh viên bán trong suốt.
- **Ảnh minh họa:** `![Header](./images/header.png)`

### 2.2. `StatCard`
- **Thay đổi giao diện:** Chuyển từ text rời sang lưới 3 cột ngang (`flexDirection: 'row'`, `gap: 10`) có `borderTopWidth` phân màu theo chỉ số.
- **Ảnh minh họa:** `![StatCard](./images/stat-card.png)`

### 2.3. `CourseCard`
- **Thay đổi giao diện:** Thêm `tag` trạng thái, thanh tiến độ phần trăm (`progressBarFill`) và phản hồi khi chạm chọn môn học.
- **Ảnh minh họa:** `![CourseCard](./images/course-card.png)`

### 2.4. `BottomMenu`
- **Thay đổi giao diện:** Cố định thanh menu ở đáy `Home`, làm nổi bật tab đang chọn (`activeLabel`).
- **Ảnh minh họa:** `![BottomMenu](./images/bottom-menu.png)`

### 2.5. Tổng thể `Home`
- **Ảnh minh họa:** `![Home Full](./images/home-full.png)`
