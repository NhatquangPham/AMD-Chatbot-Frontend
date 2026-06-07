# Component Guidelines

## Phân lớp

- `components/common`: Button, Card, Modal, Badge, input và state components không biết domain.
- `components/layout`: Sidebar, Topbar và responsive navigation.
- `features/<domain>`: component và service gắn với nghiệp vụ.
- `pages`: chỉ chịu trách nhiệm layout route và phối hợp feature.

## Quy ước

- Component React dùng PascalCase, helper/service dùng camelCase.
- Không đặt mock data trực tiếp trong component.
- Không hardcode endpoint hoặc status string trong page.
- Form giữ state cục bộ cho foundation; chỉ thêm state library khi thực sự cần.
- Action async phải có trạng thái pending và message lỗi dễ hiểu.
- Dùng semantic HTML, label cho form và `aria-label` cho icon button.

## Tách logic

Tách component khi nó tái sử dụng, có logic riêng hoặc làm page khó đọc. Tránh tạo abstraction chỉ để bọc một thẻ đơn giản.

