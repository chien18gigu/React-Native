# Bài tập 10: Ứng dụng giỏ hàng mini với Redux (`ShoppingApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `ShoppingApp`
- **Link ứng dụng Expo:** https://snack.expo.dev/@a-chien/shoppingapp

## 1. Kiến trúc & Chức năng
- Danh sách 8 sản phẩm (`ProductCard`) + xem chi tiết (`ProductDetail`).
- Quản lý giỏ hàng tập trung bằng Redux Toolkit (`cartSlice`, `store`), giữ nguyên dữ liệu khi chuyển màn hình.
- Biểu tượng giỏ hàng (`CartBadge`) tự cập nhật tổng số lượng.
- Tăng/giảm số lượng, xóa sản phẩm (`CartItem`), tính tổng tự động & thanh toán giả lập (`CartSummary`).

## 2. Mã nguồn & Ảnh thay đổi giao diện
- Danh sách sản phẩm + `CartBadge`: `![Products](./images/products.png)`
- Chi tiết sản phẩm (`ProductDetail`): `![Detail](./images/detail.png)`
- Giỏ hàng (`CartItem`, `CartSummary`): `![Cart](./images/cart.png)`
- Đặt hàng thành công: `![Checkout](./images/checkout.png)`
