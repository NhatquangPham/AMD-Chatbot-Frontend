# System Architecture

## Luồng tổng thể

```text
AMD Website
  -> Chatbot Widget
  -> Backend API (Intern A)
     -> RAG / Intent Agent / Lead DB / Email / Follow-up Scheduler
  -> Admin Dashboard (Intern B)
```

## Các khối

### Website và Widget

Website tải một file `chatbot-widget.js`. Widget đọc `window.AMDChatbotConfig`, lấy runtime config từ API khi có thể, lưu session tạm trong `sessionStorage`, và gửi message tới `POST /chat/message`.

### Backend API

Backend là nguồn dữ liệu thật và thuộc phạm vi Intern A. Repo này chỉ có placeholder, API contract và fallback mock để không block phát triển UI.

### Admin Dashboard

Admin là SPA nội bộ có login. Các feature gọi qua service layer; service có thể dùng mock hoặc API tùy `VITE_USE_MOCKS`.

## Nguyên tắc tích hợp

- JSON là format trao đổi chính, riêng upload dùng `multipart/form-data`.
- Token admin được gắn dưới dạng `Authorization: Bearer <token>`.
- UI không phụ thuộc trực tiếp vào chi tiết database.
- Runtime config thay đổi qua Settings, không yêu cầu build lại frontend.

## Out of scope v1

CRM thật, Zalo OA thật, SMS, voice, multi-tenant, báo giá tự động, analytics nâng cao và code backend production.

