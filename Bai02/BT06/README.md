# Bài tập 6: Ứng dụng quản lý thời khóa biểu cá nhân (`ScheduleApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `ScheduleApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/scheduleapp

## 1. Tính năng & Component
- `Header`: Hiển thị tên ứng dụng `ScheduleApp`, tên sinh viên **A Chiến** và tổng số môn học.
- `DaySelector`: Thanh 7 ngày trong tuần (`T2`–`CN`) theo hàng ngang, có chấm báo ngày có lịch.
- `ScheduleCard`: Thẻ lịch học phân biệt màu sắc theo từng môn, hiển thị môn học, phòng học, giờ học và giảng viên.
- `EmptySchedule`: Thông báo khi ngày được chọn không có lịch học (`T7`, `CN`).

## 2. Mã nguồn & Ảnh thay đổi giao diện
- Lịch học ngày có môn (`T2`): `![Schedule T2](./images/schedule-t2.png)`
- Chuyển sang ngày khác (`T3`–`T6`): `![Schedule T3](./images/schedule-t3.png)`
- Trạng thái trống (`T7` / `CN`): `![Empty Schedule](./images/schedule-empty.png)`
