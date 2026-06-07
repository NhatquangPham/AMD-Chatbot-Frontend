import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const widgetApi = {
  config: () => httpClient.get(API_ENDPOINTS.WIDGET.CONFIG),
  sendMessage: (payload) => httpClient.post(API_ENDPOINTS.WIDGET.MESSAGE, payload),
};

