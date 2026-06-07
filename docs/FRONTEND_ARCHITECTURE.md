# Frontend Architecture

## Admin Dashboard

Admin được tổ chức theo bốn lớp:

1. `pages/`: ghép feature thành route-level screen.
2. `features/`: UI và logic theo domain.
3. `components/`: primitive dùng chung, layout và table patterns.
4. `api/` + `mocks/`: nguồn dữ liệu có thể thay thế.

`AuthProvider` giữ session frontend. `ProtectedRoute` bảo vệ route dashboard. Mọi endpoint nằm trong `api/endpoints.js` để tránh rải path trong component.

## Mock strategy

Mock data phản ánh schema và workflow trong spec. Service trả Promise có delay nhỏ để UI thể hiện loading. Khi backend sẵn sàng, service đổi sang API module mà không thay đổi component.

## Widget

Widget dùng Vanilla JS và CSS đặt dưới namespace `amd-chatbot-*`. Vite build ở library mode thành một script IIFE. State, API, storage, templates và render được tách riêng để dễ test.

## Thiết kế UI

- Admin dùng nền sáng, sidebar navy và điểm nhấn cyan/lime.
- Màn hình dữ liệu ưu tiên scan nhanh, status badge và action rõ.
- Widget gọn, không che nội dung website, hỗ trợ mobile.
- Không dùng dashboard analytics nâng cao trong v1.

