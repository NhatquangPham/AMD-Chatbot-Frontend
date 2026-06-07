import { WIDGET_ROOT_ID, WIDGET_STYLE_ID } from "./constants";

export function injectStyles(cssText) {
  if (document.getElementById(WIDGET_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = WIDGET_STYLE_ID;
  style.textContent = cssText;
  document.head.appendChild(style);
}

export function createWidgetRoot() {
  const existing = document.getElementById(WIDGET_ROOT_ID);
  if (existing) return existing;
  const root = document.createElement("div");
  root.id = WIDGET_ROOT_ID;
  document.body.appendChild(root);
  return root;
}

export function scrollMessages(root) {
  const messages = root.querySelector(".amd-chatbot-messages");
  if (messages) messages.scrollTop = messages.scrollHeight;
}

