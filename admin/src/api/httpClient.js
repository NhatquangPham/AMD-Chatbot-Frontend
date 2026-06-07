import axios from "axios";
import { appConfig } from "../config/appConfig";

export const httpClient = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: appConfig.apiTimeoutMs,
});

httpClient.interceptors.request.use((request) => {
  const token = localStorage.getItem(appConfig.tokenKey);
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  return request;
});

httpClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const apiError = new Error(
      error.response?.data?.message
        || error.response?.data?.detail
        || error.message
        || "Không thể kết nối API.",
    );
    apiError.status = error.response?.status || 0;
    apiError.code = error.response?.data?.code || "API_ERROR";
    apiError.details = error.response?.data?.details || {};
    if (apiError.status === 401) {
      window.dispatchEvent(new CustomEvent("amd-admin-auth-expired"));
    }
    return Promise.reject(apiError);
  },
);
