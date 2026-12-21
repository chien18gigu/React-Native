# SoundShelf (MyApp_V1) — Ứng dụng Nhạc & Tâm trạng Cá nhân

### Tác giả: A Chiến · Sinh viên

### Nền tảng: React Native & Expo Snack (MyApp_V1)

### Link ứng dụng Expo: https://snack.expo.dev/@a-chien/thiet-ke-ung-dung-ca-nhan

## 1. Ý tưởng ứng dụng

SoundShelf là ứng dụng kệ nhạc và trình phát cá nhân theo tâm trạng dành cho A Chiến, lấy cảm hứng từ trải nghiệm trực quan sáng màu và năng động của các nền tảng âm nhạc hiện đại (như Apple Music và SoundCloud). Thay vì chỉ lưu danh sách tĩnh, ứng dụng giúp người dùng tổ chức bản nhạc theo tâm trạng (Chill, Tập trung, Năng lượng), đánh dấu Yêu thích, tìm kiếm nhanh, thêm bài hát mới và điều khiển phát nhạc trực tiếp qua thanh Mini Player cũng như Trình phát mở rộng toàn màn hình.

## 2. Chức năng chính

Quản lý & thêm bài hát mới: Mở/đóng bảng thêm nhạc trực tiếp ngay trên màn hình chính để nhập Tên bài hát (bắt buộc), Nghệ sĩ, Album và chọn thẻ tâm trạng; tự động gắn bảng màu chủ đạo và chuyển sang phát bài vừa thêm.

Tìm kiếm & lọc thông minh: Tìm kiếm theo tên bài hát, nghệ sĩ hoặc album; lọc nhanh theo các nhóm Tất cả, Yêu thích, Chill, Tập trung, Năng lượng kèm trạng thái rỗng rõ ràng khi không có kết quả khớp.

Yêu thích & phát/tạm dừng: Bấm vào từng bài để chọn phát hoặc tạm dừng, bấm biểu tượng trái tim để lưu/bỏ lưu vào danh sách Yêu thích.

Mini Player & Trình phát mở rộng (Modal): Thanh trình phát nổi ở đáy màn hình hiển thị tiến độ và nút phát/tạm dừng; chạm vào để mở trình phát mở rộng với đĩa nhạc xoay mượt (Animated + Easing), nhảy mốc thời gian nhanh (15% – 90%), chuyển bài trước/sau và lưu yêu thích.

## 3. Các component và chức năng từng component

TopBar: Hiển thị logo đa sắc SoundShelf, lời chào cá nhân (A Chiến), tổng số bản nhạc và nút + Thêm nhạc / Đóng để bật/tắt bảng nhập liệu.

AddSongPanel: Biểu mẫu nhập thông tin bài hát mới (TextInput), chọn tâm trạng và nút Lưu bài hát có kiểm tra dữ liệu hợp lệ (.trim()).

FeaturedBanner: Thẻ nổi bật hiển thị bản nhạc hiện tại theo bảng màu chủ đạo, thời gian phát và lối tắt mở trình phát mở rộng.

TrackCard: Hiển thị từng bản nhạc trong danh sách (biểu tượng trạng thái phát/tạm dừng, tên bài, nghệ sĩ, tâm trạng, thời lượng) cùng nút đánh dấu Yêu thích.

MiniPlayerBar: Thanh điều khiển cố định phía dưới gồm ảnh/biểu tượng đĩa nhạc, thông tin bài đang phát, nút phát/tạm dừng nhanh và thanh tiến trình.

ExpandedPlayerModal: Màn hình trình phát toàn diện dạng Modal với đĩa nhạc quay bằng Animated.timing + Easing.linear, thanh tiến trình, các nút mốc thời gian và cụm nút điều khiển Trước / Phát-Tạm dừng / Tiếp theo.

App: Component gốc quản lý toàn bộ state (songs, currentId, isPlaying, isExpanded, selectedMood, searchText, trạng thái form), bộ đếm thời gian phát (useEffect + setInterval), logic lọc/tìm kiếm và định nghĩa StyleSheet.

## 4. Cách chạy và kiểm tra trên Expo

Mở Expo Snack, đặt tên dự án là MyApp_V1 và dán mã nguồn App.js vào trình soạn thảo.

Nhấn Save để lưu dự án và sao chép đường dẫn trên thanh địa chỉ vào mục Link ứng dụng Expo ở đầu tài liệu này.

Xem kết quả trực tiếp trên tab Web hoặc chọn My Device và quét mã QR bằng ứng dụng Expo Go trên điện thoại (lưu ý phiên bản SDK của Snack tương thích với Expo Go trên máy).
