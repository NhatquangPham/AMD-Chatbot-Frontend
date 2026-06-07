# Project Overview

## Bối cảnh

AMD AI Solutions cần một chatbot nhúng trên website để trả lời FAQ, nhận diện khách có nhu cầu, thu thập lead theo hội thoại tự nhiên và hỗ trợ team AMD theo dõi follow-up. Admin Dashboard giúp vận hành hệ thống mà không sửa code.

## Mục tiêu repo

Repo này tạo nền tảng có thể chạy được cho phần Intern B trong 8 tuần:

- Dựng UI vận hành cho Knowledge Base, Lead, Follow-up và Settings.
- Dựng widget public có thể nhúng bằng script.
- Chuẩn hóa route, component, mock data và API contract.
- Cung cấp tài liệu để developer khác setup trong dưới 30 phút.

## Ranh giới trách nhiệm

| Intern B, repo này | Intern A, backend |
|---|---|
| Admin UI và authentication UI | JWT validation và user storage |
| Widget UI và API caller | RAG, intent detection và lead collection |
| Mock services và API contract | API endpoints và database |
| Follow-up management UI | Scheduler và email delivery |
| Settings UI | Runtime settings persistence |

## Success criteria của foundation

- Admin và widget build được độc lập.
- Các route chính render được bằng mock data.
- UI có loading, empty và error patterns.
- Widget gửi tin nhắn và có fallback response khi backend chưa chạy.
- Không có secret trong source.

