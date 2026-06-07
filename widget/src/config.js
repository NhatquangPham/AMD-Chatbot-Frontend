export const DEFAULT_WIDGET_CONFIG = {
  apiBaseUrl: import.meta.env?.VITE_WIDGET_API_BASE_URL || "http://localhost:8000/api",
  position: "bottom-right",
  language: "VI",
  botName: "Ami by AMD",
  welcomeMessage: "Xin chào, AMD có thể hỗ trợ anh/chị khám phá giải pháp AI nào hôm nay?",
  handoffMessage: "Team AMD sẽ liên hệ trong vòng 24h làm việc. Nếu cần hỗ trợ gấp, anh/chị có thể nhắn Zalo 0900 000 000.",
  runtimeConfig: true,
  requestTimeoutMs: 3500,
  fallbackMode: "auto",
};

function compact(value = {}) {
  return Object.fromEntries(Object.entries(value).filter(([, next]) => next !== undefined && next !== null && next !== ""));
}

export function normalizeRuntimeConfig(value = {}) {
  const source = value.config || value.chatbot || value;
  return compact({
    botName: source.botName || source.bot_name,
    welcomeMessage: source.welcomeMessage || source.welcome_message,
    handoffMessage: source.handoffMessage || source.handoff_message,
    language: source.language || source.default_language,
    position: source.position,
    avatarUrl: source.avatarUrl || source.avatar_url,
    zaloNumber: source.zaloNumber || source.zalo_number,
    calendlyLink: source.calendlyLink || source.calendly_link,
    workingHours: source.workingHours || source.working_hours,
    fallbackMode: source.fallbackMode || source.fallback_mode,
  });
}

export function resolveConfig(...sources) {
  return sources.reduce((config, source) => ({ ...config, ...compact(source) }), { ...DEFAULT_WIDGET_CONFIG });
}
