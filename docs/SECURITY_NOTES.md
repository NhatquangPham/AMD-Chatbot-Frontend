# Frontend Security Notes

## Foundation rules

- Không commit API key, SMTP password, SendGrid credential hoặc JWT thật.
- Chỉ biến `VITE_*` không nhạy cảm mới được đưa vào client bundle.
- Token admin hiện lưu localStorage cho POC; backend production cần thống nhất expiry, refresh và logout policy.
- Widget render nội dung bằng escape HTML trước khi đưa vào DOM.
- Upload UI chỉ kiểm tra extension để UX tốt hơn; backend vẫn phải validate MIME, size và content.

## Trước deploy

- Scan secret trong source và Git history.
- Xác nhận CORS allowlist, HTTPS, CSP và rate limit với Intern A.
- Kiểm tra error response không lộ stack trace hoặc credential.
- Thay mock login bằng API auth thật.

