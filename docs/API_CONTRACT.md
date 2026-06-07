# API Contract

Base URL development: `http://localhost:8000/api`

Admin frontend có thể tắt mock theo từng module bằng `VITE_USE_MOCK_AUTH`, `VITE_USE_MOCK_DOCUMENTS`, `VITE_USE_MOCK_LEADS`, `VITE_USE_MOCK_FOLLOWUPS`, `VITE_USE_MOCK_SETTINGS`, `VITE_USE_MOCK_WIDGET`.

Mọi admin endpoint, trừ login và public widget endpoints, nhận header:

```http
Authorization: Bearer <jwt>
```

## Auth

### `POST /auth/login`

```json
{
  "email": "admin@amd.vn",
  "password": "password"
}
```

```json
{
  "access_token": "jwt_token",
  "token_type": "bearer",
  "user": { "id": 1, "name": "AMD Operator", "email": "admin@amd.vn" }
}
```

## Documents

- `GET /documents`
- `POST /documents/upload` using `multipart/form-data`
- `DELETE /documents/:id`
- `POST /documents/:id/reindex`
- `GET /documents/:id/chunks`

Document shape:

```json
{
  "id": "doc_001",
  "filename": "amd-services.pdf",
  "status": "ready",
  "chunk_count": 24,
  "uploaded_at": "2026-06-04T10:00:00+07:00"
}
```

## Leads

### `GET /leads`

Query: `status`, `search`, `sort`, `page`, `limit`.

- `GET /leads/:id`
- `PATCH /leads/:id/status` body `{ "status": "CONTACTED" }`
- `PATCH /leads/:id/notes` body `{ "notes": "Đã gọi lần đầu." }`
- `GET /leads/:id/follow-ups`

Lead detail includes `fields`, `chat_log`, `notes` and `next_followup_at`.

## Follow-ups

- `GET /follow-ups?status=pending`
- `POST /follow-ups` body `{ "lead_id": "LD-1048", "lead_name": "Nguyễn Hoàng Nam", "type": "email_customer", "scheduled": "2026-06-06T09:00:00+07:00" }`
- `PATCH /follow-ups/:id/result`

```json
{
  "status": "sent",
  "result_note": "Khách đã phản hồi qua email."
}
```

## Settings

- `GET /settings`
- `PATCH /settings/chatbot`
- `PATCH /settings/lead-fields`
- `PATCH /settings/email-notification`
- `POST /settings/email-notification/test`
- `GET /settings/follow-up-rules`
- `PUT /settings/follow-up-rules` body `{ "rules": [] }` for admin bulk-save
- `POST /settings/follow-up-rules`
- `PATCH /settings/follow-up-rules/:id`
- `DELETE /settings/follow-up-rules/:id`

Settings response gồm `chatbot`, `lead_fields`, `email_notification`, `followup_rules`, `integrations`.

## Widget

### `GET /widget/config`

Trả public runtime config, không trả secret. Frontend chấp nhận cả snake_case từ Settings hoặc camelCase.

```json
{
  "bot_name": "Ami by AMD",
  "welcome_message": "Xin chào...",
  "handoff_message": "Team AMD sẽ liên hệ trong vòng 24h làm việc.",
  "default_language": "VI",
  "position": "bottom-right"
}
```

### `POST /chat/message`

```json
{
  "session_id": "sess_public_001",
  "message": "Tôi muốn tư vấn chatbot CSKH",
  "language": "VI",
  "source": "widget",
  "page_url": "https://customer-site.example/pricing",
  "user_agent": "Mozilla/5.0 ..."
}
```

```json
{
  "message": {
    "role": "bot",
    "content": "AMD có thể hỗ trợ. Anh/chị cho mình biết quy mô dự kiến?",
    "timestamp": "2026-06-04T14:31:00+07:00"
  },
  "session_id": "sess_public_001",
  "lead_state": "COLLECTING",
  "handoff": false
}
```

### `GET /notifications`

```json
{
  "notifications": [
    {
      "id": "NT-3001",
      "type": "lead",
      "title": "Lead mới từ widget",
      "message": "Nguyễn Hoàng Nam vừa để lại nhu cầu tư vấn chatbot CSKH.",
      "href": "/leads/LD-1048",
      "created_at": "2026-06-06T10:34:00+07:00",
      "read": false
    }
  ]
}
```

### `PATCH /notifications/{id}/read`

Marks one notification as read and returns the updated notification.

### `PATCH /notifications/read-all`

Marks all notifications as read and returns the updated list.

## Error shape

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Dữ liệu không hợp lệ",
  "details": {}
}
```

## OpenAPI

Swagger/OpenAPI source of truth: `docs/openapi.yaml`.
