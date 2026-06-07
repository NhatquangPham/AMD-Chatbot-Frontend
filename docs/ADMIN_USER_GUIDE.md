# Admin User Guide

## Login

Dùng tài khoản mock trong root README để vào dashboard. Khi API thật sẵn sàng, login sẽ gọi `POST /auth/login`.

## Knowledge Base

1. Mở Knowledge Base.
2. Chọn hoặc kéo file `.pdf`, `.docx`, `.txt`, `.md` vào vùng upload.
3. Theo dõi trạng thái indexing.
4. Dùng Preview để xem chunks, Re-index khi nội dung đổi, Delete khi tài liệu không còn dùng.

## Leads

Search theo tên/liên hệ, lọc status và mở lead để xem toàn bộ thông tin. Tại detail, admin có thể cập nhật status, ghi chú nội bộ và xem lịch sử chat/follow-up.

## Follow-ups

Lọc job theo trạng thái. Dùng result editor để ghi lại kết quả xử lý. Scheduler và gửi email thật do backend thực hiện.

## Settings

- Chatbot: tên, lời chào, handoff, ngôn ngữ, giờ làm việc.
- Lead Fields: bật/tắt và quản lý trường linh hoạt.
- Email Notification: người nhận, provider và template.
- Follow-up Rules: CRUD rule theo status và delay.
- Integrations: placeholder cho roadmap sau v1.

## Widget Preview

Dùng preview để kiểm tra trải nghiệm và lấy embed snippet trước khi đưa lên website AMD.

