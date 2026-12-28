# Bài tập 9: Ứng dụng Flashcard học từ vựng (`FlashCardApp`)

- **Sinh viên:** A Chiến
- **Tên bài nộp Expo:** `FlashCardApp`
- **Link ứng dụng Expo:** https://snack.expo.dev/@a-chien/flashcardapp

## 1. Tính năng & Animated API
- Chọn bộ từ vựng (`DeckCard`).
- Lật thẻ 2 mặt Anh – Việt mượt mà bằng `Animated.spring` + `interpolate` (`Flashcard`).
- Thanh tiến độ động (`ProgressBar`), hiển thị `x/y thẻ`.
- Điều hướng `Quay lại` / `Tiếp theo` và đánh giá `Đã nhớ` / `Cần ôn tập` (`StudyControls`).
- Hiệu ứng hoàn thành khi học hết bộ từ (`ResultSummary`), hỗ trợ ôn lại nhóm thẻ cần ôn tập.

## 2. Mã nguồn & Ảnh thay đổi giao diện
- Màn hình chọn bộ từ vựng (`DeckCard`): `![Decks](./images/decks.png)`
- Mặt trước thẻ (`Flashcard` - Tiếng Anh): `![Front](./images/flashcard-front.png)`
- Mặt sau sau khi lật (`Flashcard` - Tiếng Việt): `![Back](./images/flashcard-back.png)`
- Tiến độ & điều khiển (`ProgressBar`, `StudyControls`): `![Controls](./images/controls.png)`
- Tổng kết hoàn thành (`ResultSummary`): `![Summary](./images/summary.png)`
