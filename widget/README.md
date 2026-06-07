# AMD Chatbot Widget

Vanilla JavaScript widget public cho website AMD. Widget dùng namespace CSS riêng, có thể build thành một file `chatbot-widget.js`, tự nạp runtime config từ `/widget/config`, lưu session tạm và fallback khi backend chưa chạy.

## Run

```bash
npm run dev:widget
```

Mở `http://localhost:5174/demo.html`.

## Build

```bash
npm run build:widget
```

Output: `widget/dist/chatbot-widget.js`.

## Embed

```html
<script>
  window.AMDChatbotConfig = {
    apiBaseUrl: "http://localhost:8000/api",
    position: "bottom-right",
    language: "VI",
    botName: "Ami by AMD",
    runtimeConfig: true,
    fallbackMode: "auto"
  };
</script>
<script src="/chatbot-widget.js"></script>
```

## UI states

Open/close, bot/user message, typing, timestamp, loading, error, lead state, handoff và mobile responsive.

Khi `runtimeConfig` bật, backend Settings có thể đổi `bot_name`, `welcome_message`, `handoff_message`, `default_language` và `position` mà không cần build lại script.

Đặt `fallbackMode: "off"` khi cần kiểm thử API thật nghiêm ngặt. Khi đó widget sẽ hiển thị lỗi thay vì tự dùng fallback conversation nếu `/chat/message` không phản hồi.

## Browser note

Mục tiêu là các browser evergreen hiện đại hỗ trợ `fetch`, `Promise`, `sessionStorage` và CSS variables.
