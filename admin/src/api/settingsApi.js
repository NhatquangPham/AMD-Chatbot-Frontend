import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const settingsApi = {
  get: () => httpClient.get(API_ENDPOINTS.SETTINGS.ROOT),
  updateChatbot: (payload) => httpClient.patch(API_ENDPOINTS.SETTINGS.CHATBOT, payload),
  updateLeadFields: (payload) => httpClient.patch(API_ENDPOINTS.SETTINGS.LEAD_FIELDS, payload),
  updateEmail: (payload) => httpClient.patch(API_ENDPOINTS.SETTINGS.EMAIL, payload),
  testEmail: (payload) => httpClient.post(API_ENDPOINTS.SETTINGS.EMAIL_TEST, payload),
  listRules: () => httpClient.get(API_ENDPOINTS.SETTINGS.RULES),
  replaceRules: (rules) => httpClient.put(API_ENDPOINTS.SETTINGS.RULES, { rules }),
  createRule: (payload) => httpClient.post(API_ENDPOINTS.SETTINGS.RULES, payload),
  updateRule: (id, payload) => httpClient.patch(API_ENDPOINTS.SETTINGS.RULE_DETAIL(id), payload),
  removeRule: (id) => httpClient.delete(API_ENDPOINTS.SETTINGS.RULE_DETAIL(id)),
};
