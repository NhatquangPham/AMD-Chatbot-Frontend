# Chatbot Widget Embed Guide

## Basic embed

Đặt script trước thẻ đóng `</body>`:

```html
<script src="https://your-domain.com/chatbot-widget.js"></script>
```

## Embed với cấu hình

```html
<script>
  window.AMDChatbotConfig = {
    apiBaseUrl: "http://localhost:8000/api",
    position: "bottom-right",
    language: "VI",
    botName: "AMD AI Assistant",
    welcomeMessage: "Xin chào, AMD có thể hỗ trợ anh/chị gì hôm nay?"
  };
</script>
<script src="https://your-domain.com/chatbot-widget.js"></script>
```

## Config options

| Option | Default | Mô tả |
|---|---|---|
| `apiBaseUrl` | `http://localhost:8000/api` | Backend API root |
| `position` | `bottom-right` | `bottom-right` hoặc `bottom-left` |
| `language` | `VI` | `VI` hoặc `EN` |
| `botName` | `AMD AI Assistant` | Tên trong header |
| `welcomeMessage` | Built-in greeting | Tin nhắn đầu tiên |
| `fallbackMode` | `auto` | `auto` dùng fallback khi backend chưa sẵn sàng; `off` dùng để test API thật |

## Local demo

Chạy `npm run dev:widget`, sau đó mở:

- `http://localhost:5174/demo.html`
- `examples/minimal-embed-demo.html` sau khi build widget
- `examples/amd-website-demo.html` sau khi build widget

## Expected behavior

Widget xuất hiện ở góc cấu hình, mở/đóng được, gửi message, tự nạp runtime config từ `GET /widget/config`, hiển thị fallback khi backend chưa sẵn sàng và thích ứng trên mobile.

## Runtime config

Nếu backend trả `bot_name`, `welcome_message`, `handoff_message`, `default_language`, `position` từ Settings, widget sẽ dùng các giá trị đó ở runtime. Để tắt việc nạp runtime config trên một trang embed cụ thể:

```html
<script>
  window.AMDChatbotConfig = {
    runtimeConfig: false,
    fallbackMode: "off",
    botName: "Local override"
  };
</script>
```
