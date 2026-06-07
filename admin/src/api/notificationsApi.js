import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const notificationsApi = {
  list: () => httpClient.get(API_ENDPOINTS.NOTIFICATIONS.LIST),
  markRead: (id) => httpClient.patch(API_ENDPOINTS.NOTIFICATIONS.READ(id)),
  markAllRead: () => httpClient.patch(API_ENDPOINTS.NOTIFICATIONS.READ_ALL),
};
