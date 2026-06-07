import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const authApi = {
  login: (payload) => httpClient.post(API_ENDPOINTS.AUTH.LOGIN, payload),
};

