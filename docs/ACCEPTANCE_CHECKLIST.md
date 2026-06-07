# Acceptance Checklist - Intern B

## Chatbot Widget

- [x] Floating button, open/close, message bubbles, input và send.
- [x] Typing indicator, timestamp, loading và error state.
- [x] Handoff message, mobile responsive và isolated CSS.
- [x] Build thành một script và có demo HTML.
- [x] Runtime config load từ `/widget/config` và fallback lead state machine cho demo frontend.
- [x] Playwright xác minh widget gọi `POST /chat/message` khi backend route có sẵn và `fallbackMode: "off"`.
- [ ] Kết nối backend để kiểm chứng FAQ, intent và lead collection thật.

## Admin Authentication

- [x] Login UI, mock JWT, protected routes, logout và login error state.
- [x] Auth service có API adapter, token header và auto logout khi backend trả 401.
- [ ] Kiểm chứng token refresh/expiry với backend thật.

## Knowledge Base

- [x] Upload UI cho `.pdf`, `.docx`, `.txt`, `.md`.
- [x] List, status, delete, re-index và chunk preview.
- [x] Upload/delete/re-index/chunk preview đã đi qua service adapter, có confirm/error/retry states.
- [x] Chunk preview không bị stale request mở lại sau khi người dùng đóng modal.
- [ ] Kiểm chứng ingest/vector behavior với backend thật.

## Lead Management

- [x] Search, status filter, created sort và detail page.
- [x] Flexible fields, chat log, status update, note và follow-up history.
- [x] Manual follow-up override tạo job qua API-ready hook.
- [x] Lead list/detail/status/note/follow-up calls đã chuẩn hóa cho API thật hoặc mock theo module.

## Follow-up Management

- [x] Jobs table, filter, statuses và result note editor.
- [x] Follow-up job create/update API hooks đã có để nối scheduler backend.
- [ ] Kiểm chứng scheduler/email execution với backend thật.

## Settings

- [x] Chatbot, Lead Fields, Email Notification, Follow-up Rules và Integrations tabs.
- [x] Lead field CRUD UI và follow-up rule CRUD UI.
- [x] Settings list tabs có empty state rõ ràng khi chưa có field/rule.
- [x] Client-side validation cho chatbot settings, email template, lead field keys và follow-up rule delay/template.
- [x] Runtime config concept, không hardcode secret.
- [x] Settings save qua API adapter, widget dùng bot name/welcome/handoff từ runtime config.
- [x] Email notification có test hook để gọi backend SendGrid/SMTP khi sẵn sàng.

## Documentation và readiness

- [x] Root/Admin/Widget README, API contract, embed guide và admin user guide.
- [x] Swagger/OpenAPI contract tại `docs/openapi.yaml`.
- [x] Weekly plan, testing checklist và architecture docs.
- [x] `npm run test:frontend` smoke check cho scope Intern B tuần 1-5.
- [x] `npm run test:e2e` Playwright coverage cho desktop/mobile Week 1-5 frontend flows.
- [x] `.env.example`, backend placeholder và structure check.
- [ ] Public deployment, video demo và presentation.
