import { escapeHtml, formatTime } from "./utils";

function messageTemplate(message) {
  return `
    <div class="amd-chatbot-message amd-chatbot-message--${message.role}">
      <div class="amd-chatbot-avatar">${message.role === "bot" ? "A" : "Bạn"}</div>
      <div>
        <div class="amd-chatbot-bubble">${escapeHtml(message.content)}</div>
        <time>${formatTime(message.timestamp)}</time>
      </div>
    </div>`;
}

function leadStateTemplate(state) {
  if (!state.leadState || state.leadState === "IDLE") return "";
  const label = state.leadState === "COMPLETE" ? "Lead complete" : "Đang thu thập lead";
  return `<div class="amd-chatbot-flow">${label}</div>`;
}

export function widgetTemplate(state) {
  const sideClass = state.config.position === "bottom-left" ? "amd-chatbot-root--left" : "";
  return `
    <div class="amd-chatbot-root ${sideClass}">
      <button class="amd-chatbot-launcher ${state.isOpen ? "amd-chatbot-launcher--open" : ""}" aria-label="${state.isOpen ? "Đóng chat" : "Mở chat"}">
        <span class="amd-chatbot-launcher-icon">${state.isOpen ? "×" : "A"}</span>
        <span class="amd-chatbot-launcher-ping"></span>
      </button>
      <section class="amd-chatbot-panel ${state.isOpen ? "amd-chatbot-panel--open" : ""}" aria-label="AMD chatbot">
        <header class="amd-chatbot-header">
          <div class="amd-chatbot-brand-avatar">A</div>
          <div class="amd-chatbot-header-copy">
            <strong>${escapeHtml(state.config.botName)}</strong>
            <span><i></i> Online · phản hồi ngay</span>
          </div>
          <button class="amd-chatbot-close" aria-label="Đóng chat">−</button>
        </header>
        <div class="amd-chatbot-messages">
          <div class="amd-chatbot-session-bar">
            <span>Dữ liệu phiên được lưu tạm trên trình duyệt</span>
            <button class="amd-chatbot-reset" type="button">Reset</button>
          </div>
          ${leadStateTemplate(state)}
          ${state.messages.map(messageTemplate).join("")}
          ${state.isLoading ? '<div class="amd-chatbot-typing"><span></span><span></span><span></span></div>' : ""}
          ${state.error ? `<div class="amd-chatbot-error">${escapeHtml(state.error)}</div>` : ""}
          ${state.handoff ? '<div class="amd-chatbot-handoff">Đã ghi nhận yêu cầu handoff. Team AMD sẽ tiếp nhận từ đây.</div>' : ""}
        </div>
        <form class="amd-chatbot-form">
          <input aria-label="Tin nhắn" autocomplete="off" placeholder="Nhập câu hỏi..." ${state.isLoading ? "disabled" : ""} />
          <button aria-label="Gửi tin nhắn" ${state.isLoading ? "disabled" : ""}>Gửi</button>
        </form>
        <footer>Powered by AMD AI Solutions</footer>
      </section>
    </div>`;
}
