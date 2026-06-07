export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
  },
  DOCUMENTS: {
    LIST: "/documents",
    UPLOAD: "/documents/upload",
    DELETE: (id) => `/documents/${id}`,
    REINDEX: (id) => `/documents/${id}/reindex`,
    CHUNKS: (id) => `/documents/${id}/chunks`,
  },
  LEADS: {
    LIST: "/leads",
    DETAIL: (id) => `/leads/${id}`,
    STATUS: (id) => `/leads/${id}/status`,
    NOTES: (id) => `/leads/${id}/notes`,
    FOLLOWUPS: (id) => `/leads/${id}/follow-ups`,
  },
  FOLLOWUPS: {
    LIST: "/follow-ups",
    CREATE: "/follow-ups",
    RESULT: (id) => `/follow-ups/${id}/result`,
  },
  SETTINGS: {
    ROOT: "/settings",
    CHATBOT: "/settings/chatbot",
    LEAD_FIELDS: "/settings/lead-fields",
    EMAIL: "/settings/email-notification",
    EMAIL_TEST: "/settings/email-notification/test",
    RULES: "/settings/follow-up-rules",
    RULE_DETAIL: (id) => `/settings/follow-up-rules/${id}`,
  },
  WIDGET: {
    CONFIG: "/widget/config",
    MESSAGE: "/chat/message",
  },
  NOTIFICATIONS: {
    LIST: "/notifications",
    READ: (id) => `/notifications/${id}/read`,
    READ_ALL: "/notifications/read-all",
  },
};
