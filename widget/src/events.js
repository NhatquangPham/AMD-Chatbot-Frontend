import { MESSAGE_ROLE } from "./constants";
import { sendMessage } from "./api";
import { clearSession, saveSession } from "./storage";
import { createId } from "./utils";

export function bindWidgetEvents(root, state, rerender) {
  const toggle = () => { state.isOpen = !state.isOpen; rerender(); };
  root.querySelector(".amd-chatbot-launcher")?.addEventListener("click", toggle);
  root.querySelector(".amd-chatbot-close")?.addEventListener("click", toggle);
  root.querySelector(".amd-chatbot-reset")?.addEventListener("click", () => {
    state.sessionId = createId("sess");
    state.messages = [{
      role: MESSAGE_ROLE.BOT,
      content: state.config.welcomeMessage,
      timestamp: new Date().toISOString(),
    }];
    state.handoff = false;
    state.leadState = "IDLE";
    state.collectedFields = {};
    state.error = "";
    clearSession();
    rerender();
  });

  root.querySelector(".amd-chatbot-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = root.querySelector(".amd-chatbot-form input");
    const content = input?.value.trim();
    if (!content || state.isLoading) return;

    state.messages.push({ role: MESSAGE_ROLE.USER, content, timestamp: new Date().toISOString() }); 
    state.isLoading = true;
    state.error = "";
    rerender(); 

    try {
      const response = await sendMessage(state.config, {
        session_id: state.sessionId,
        message: content,
        language: state.config.language,
        source: "widget",
        page_url: window.location.href,
        user_agent: window.navigator.userAgent,
      });
      state.messages.push(response.message);
      state.sessionId = response.session_id || state.sessionId;
      state.handoff = Boolean(response.handoff);
      state.leadState = response.lead_state || state.leadState;
      state.collectedFields = response.collected_fields || state.collectedFields;
      saveSession(state);
    } catch {
      state.error = "Không thể gửi tin nhắn. Vui lòng thử lại.";
    } finally {
      state.isLoading = false;
      rerender();
    }
  });
}
