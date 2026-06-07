# AMD Admin Dashboard

React/Vite/TailwindCSS dashboard cho phạm vi Intern B.

## Routes

`/login`, `/`, `/knowledge-base`, `/leads`, `/leads/:leadId`, `/follow-ups`, `/settings`, `/widget-preview`.

## Run

```bash
npm install
npm run dev:admin
```

## Environment

```env
VITE_ADMIN_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCKS=true
```

`VITE_USE_MOCKS=true` giữ UI hoạt động khi backend chưa sẵn sàng. API modules và endpoint constants đã được tạo để chuyển sang backend thật.

## Development notes

- Pages phối hợp feature components; không đặt mock trực tiếp trong page.
- Status dùng constants và badge map.
- Mock login: `admin@amd.vn` / `amd-demo-2026`.
- Không nhập secret SMTP/SendGrid thật vào frontend.

