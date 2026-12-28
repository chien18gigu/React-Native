export const PRODUCTS = [
  {
    id: 'p1',
    name: 'Bàn phím cơ Keychron K2',
    price: 1890000,
    category: 'Thiết bị',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    description: 'Layout 75%, kết nối không dây Bluetooth/USB-C, gõ êm cho lập trình.',
  },
  {
    id: 'p2',
    name: 'Chuột công thái học Logitech',
    price: 1150000,
    category: 'Thiết bị',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    description: 'Giảm mỏi cổ tay khi làm việc nhiều giờ, cảm biến mượt.',
  },
  {
    id: 'p3',
    name: 'Tai nghe chống ồn Sony',
    price: 4590000,
    category: 'Âm thanh',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Chống ồn chủ động, pin bền, phù hợp học tập và di chuyển.',
  },
  {
    id: 'p4',
    name: 'Màn hình di động 15.6 inch',
    price: 2990000,
    category: 'Màn hình',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
    description: 'Mỏng nhẹ, cắm 1 dây USB-C là chạy, tiện mang theo kiểm thử UI.',
  },
  {
    id: 'p5',
    name: 'Đèn kẹp màn hình chống chói',
    price: 690000,
    category: 'Phụ kiện',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    description: 'Chiếu sáng bàn phím không lóa màn hình, điều chỉnh 3 mức sáng.',
  },
  {
    id: 'p6',
    name: 'Giá đỡ laptop nhôm',
    price: 420000,
    category: 'Phụ kiện',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400',
    description: 'Tản nhiệt tốt, nâng tầm nhìn chuẩn công thái học.',
  },
  {
    id: 'p7',
    name: 'Hub USB-C 7 cổng',
    price: 780000,
    category: 'Kết nối',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400',
    description: 'Hỗ trợ HDMI 4K, PD 100W, đầu đọc thẻ SD và USB 3.2.',
  },
  {
    id: 'p8',
    name: 'Sạc dự phòng 20.000mAh',
    price: 950000,
    category: 'Năng lượng',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400',
    description: 'Sạc nhanh 65W, đáp ứng tốt cho điện thoại và laptop mỏng nhẹ.',
  },
];

export const formatVND = (amount) =>
  `${Number(amount || 0).toLocaleString('vi-VN')}đ`;
