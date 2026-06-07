import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const followupApi = {
  list: (params) => httpClient.get(API_ENDPOINTS.FOLLOWUPS.LIST, { params }),
  create: (payload) => httpClient.post(API_ENDPOINTS.FOLLOWUPS.CREATE, payload),
  updateResult: (id, payload) => httpClient.patch(API_ENDPOINTS.FOLLOWUPS.RESULT(id), payload),
};
