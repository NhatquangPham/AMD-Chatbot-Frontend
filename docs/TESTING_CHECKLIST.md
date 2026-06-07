# Testing Checklist

## Admin UI

- [x] Static frontend smoke check: `npm run test:frontend`.
- [x] Playwright E2E: `npm run test:e2e`.
- [x] Login success, protected dashboard và core operations render.
- [x] Protected route redirect khi chưa login.
- [x] Mọi route chính render và deep-link được.
- [ ] Invalid credentials, auth expiry và logout regression test với backend thật.
- [ ] Search/filter/sort không làm mất dữ liệu.
- [x] Modal preview không bị stale async request mở lại sau khi đóng.
- [x] Form save/edit/delete có feedback.
- [x] Lead detail tạo manual follow-up job và thấy job trong Follow-up history.
- [x] Settings Email Notification gửi test request và hiển thị feedback.

## Responsive

- [x] Sidebar hoạt động ở desktop và mobile.
- [x] Table có horizontal scroll thay vì vỡ layout.
- [x] Core pages không có horizontal document overflow trên desktop/mobile E2E.
- [ ] Manual visual QA thêm ở 360px, 768px và desktop wide.

## Data states

- [x] Loading, error và empty state hiển thị đúng ở core pages, Settings list tabs và Follow-up.
- [ ] Status badge map đúng constants.
- [ ] Date/time hiển thị theo `Asia/Ho_Chi_Minh`.

## Widget

- [x] Open/close, send bằng button và fallback lead collection.
- [x] Widget gọi `POST /chat/message` khi backend route có sẵn và `fallbackMode: "off"`.
- [x] Typing, fallback response, API error và handoff.
- [ ] Không ghi đè style của website cha.
- [ ] `bottom-left` visual regression test.
- [ ] Session tạm được khôi phục.

## Security và integration

- [ ] Không có secret/API key trong source.
- [ ] Authorization header chỉ gắn khi có token.
- [ ] Input hiển thị bằng text node, không chèn HTML không tin cậy.
- [ ] API contract được review cùng Intern A.
