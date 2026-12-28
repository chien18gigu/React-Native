# Bài tập 3: Ứng dụng nhận diện kích thước màn hình (`ScreenApp`)

- **Tên bài nộp Expo:** `ScreenApp`
- **Link ứng dụng Expo (Snack):** https://snack.expo.dev/@a-chien/screenapp

## 1. Chức năng đã thực hiện
- Sử dụng `useWindowDimensions()` để lấy chiều rộng/chiều cao vùng hiển thị và tự động cập nhật khi thay đổi kích thước.
- Xác định chế độ ngang (`width > height`) hoặc dọc (`width <= height`).
- Hiển thị 6 thẻ sản phẩm qua component tái sử dụng `ProductCard`.
- Chuyển lưới động: 1 cột khi hẹp (`< 600px`), 2 cột (`600px - 959px`), 3 cột khi rộng (`>= 960px`).

## 2. Thành phần & thay đổi giao diện
- `components/ProductCard.js`: nhận `item` và `cardWidth` qua props.
- `App.js`: cập nhật badge kích thước, hướng màn hình và `key={numColumns}` cho `FlatList`.

### Ảnh minh họa theo kích thước
- Màn hình dọc / 1 cột: `![1 Column](./images/col-1.png)`
- Màn hình trung bình / 2 cột: `![2 Columns](./images/col-2.png)`
- Màn hình ngang / rộng / 3 cột: `![3 Columns](./images/col-3.png)`
