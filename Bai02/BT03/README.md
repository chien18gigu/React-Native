# Bài tập 3: Thiết kế danh sách sản phẩm có thể tái sử dụng (`ProductApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `ProductApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/productapp

## 1. Mô tả & Yêu cầu đã đáp ứng
- Xây dựng giao diện cửa hàng thiết bị công nghệ gồm **6 sản phẩm**, mỗi sản phẩm có tên, hình ảnh, giá, danh mục và mô tả.
- Tách component `ProductCard` nhận dữ liệu qua `props` (`item`, `onPress`).
- Kết xuất danh sách bằng `FlatList` kèm `keyExtractor` và phản hồi `Alert` khi chạm chọn sản phẩm.

## 2. Mã nguồn & Lịch sử thay đổi giao diện

### 2.1. `components/ProductCard.js`
- **Thay đổi giao diện:** Bố cục ngang (`flexDirection: 'row'`), ảnh bo góc bên trái, thông tin giá + badge danh mục bên phải.
- **Ảnh minh họa:** `![ProductCard](./images/product-card.png)`

### 2.2. `App.js` (`FlatList` & Header)
- **Thay đổi giao diện:** Thêm thanh tiêu đề tối màu, danh sách cuộn mượt bằng `FlatList` và thanh trạng thái hiển thị sản phẩm vừa chọn.
- **Ảnh minh họa:** `![ProductApp List](./images/product-list.png)`
