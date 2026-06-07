# AMD AI Solutions Website Chatbot

Monorepo foundation cho dự án `AMD-INTERN-2026-CHATBOT`, tập trung vào phạm vi của Intern B: Admin Dashboard, Chatbot Widget, lớp tích hợp API frontend, mock data, demo nhúng và tài liệu bàn giao.

Repo này không triển khai AI/RAG, scheduler hay email service thật. Thư mục `backend/` chỉ đánh dấu ranh giới làm việc với Intern A.

## Phạm vi Intern B

- Admin Dashboard có login POC, protected route và JWT storage skeleton.
- Quản lý Knowledge Base, Lead, Follow-up và Settings bằng mock services.
- Widget Vanilla JavaScript có thể build thành `chatbot-widget.js`.
- API contract/OpenAPI và service adapters để đổi từng module mock sang backend thật mà không viết lại UI.
- Demo nhúng widget và tài liệu vận hành.

## Tech stack

| Khối | Công nghệ |
|---|---|
| Admin | React, Vite, TailwindCSS, React Router, Axios |
| Widget | Vanilla JavaScript, isolated CSS, Vite library build |
| Workspace | npm workspaces, tương thích pnpm workspace |
| Documentation | Markdown |

## Cấu trúc

```text
backend/    Placeholder cho Intern A
admin/      Admin Dashboard frontend
widget/     Embeddable chatbot widget
docs/       Kiến trúc, API contract, guides và checklists
examples/   Static HTML embed demos
scripts/    Build và structure checks
```

## Chạy local

Yêu cầu Node.js 20+.

```bash
npm install
npm run dev:admin
```

Admin Dashboard chạy mặc định tại `http://localhost:5173`.

Tại terminal khác:

```bash
npm run dev:widget
```

Widget demo chạy mặc định tại `http://localhost:5174/demo.html`.

Mock login:

```text
Email: admin@amd.vn
Password: amd-demo-2026
```

## Build và kiểm tra

```bash
npm run check:structure
npm run test:frontend
npm run test:e2e
npm run build
```

`test:e2e` chạy Playwright cho các flow Intern B Week 1-5 trên desktop và mobile: login, Knowledge Base upload/preview/delete, lead detail, Settings, Follow-up và widget `/chat/message`.

## Chuyển mock sang API thật theo từng module

Mặc định repo chạy mock để frontend dùng được ngay cả khi backend/RAG/email chưa sẵn sàng.
Khi backend hoàn thành từng phần, tắt mock tương ứng trong `.env`:

```bash
VITE_USE_MOCKS=true
VITE_USE_MOCK_AUTH=false
VITE_USE_MOCK_DOCUMENTS=false
VITE_USE_MOCK_LEADS=false
VITE_USE_MOCK_SETTINGS=false
VITE_USE_MOCK_WIDGET=false
```

Contract chi tiết nằm ở `docs/API_CONTRACT.md` và bản OpenAPI ở `docs/openapi.yaml`.

## Tài liệu chính

- [Tổng quan dự án](docs/PROJECT_OVERVIEW.md)
- [Kiến trúc hệ thống](docs/SYSTEM_ARCHITECTURE.md)
- [API contract](docs/API_CONTRACT.md)
- [Hướng dẫn nhúng widget](docs/EMBED_GUIDE.md)
- [Kế hoạch 8 tuần](docs/WEEKLY_PLAN.md)
- [Acceptance checklist](docs/ACCEPTANCE_CHECKLIST.md)

## Nguyên tắc phạm vi

- Không hardcode secret hoặc API key.
- Không triển khai CRM, Zalo OA, SMS, voice, multi-tenant hoặc analytics nâng cao trong v1.
- Cấu hình runtime phải đi qua Settings/API contract.
- Backend API, RAG, intent detection, email và follow-up engine thuộc phạm vi Intern A.
