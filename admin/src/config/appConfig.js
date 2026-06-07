const env = import.meta.env;

const readBoolean = (value, fallback) => {
  if (value === undefined || value === "") return fallback;
  return ["1", "true", "yes", "on"].includes(String(value).toLowerCase());
};

const rootMockMode = readBoolean(env.VITE_USE_MOCKS, true);

const moduleMockMode = (key) => readBoolean(env[`VITE_USE_MOCK_${key}`], rootMockMode);

export const appConfig = {
  apiBaseUrl: env.VITE_ADMIN_API_BASE_URL || "http://localhost:8000/api",
  apiTimeoutMs: Number(env.VITE_API_TIMEOUT_MS || 12000),
  useMocks: rootMockMode,
  mockModules: {
    auth: moduleMockMode("AUTH"),
    documents: moduleMockMode("DOCUMENTS"),
    leads: moduleMockMode("LEADS"),
    followups: moduleMockMode("FOLLOWUPS"),
    settings: moduleMockMode("SETTINGS"),
    widget: moduleMockMode("WIDGET"),
    notifications: moduleMockMode("NOTIFICATIONS"),
  },
  tokenKey: "amd_admin_token",
  userKey: "amd_admin_user",
  timezone: "Asia/Ho_Chi_Minh",
};

export function shouldUseMock(moduleName) {
  return appConfig.mockModules[moduleName] ?? appConfig.useMocks;
}

export function enabledMockModules() {
  return Object.entries(appConfig.mockModules)
    .filter(([, enabled]) => enabled)
    .map(([moduleName]) => moduleName);
}
