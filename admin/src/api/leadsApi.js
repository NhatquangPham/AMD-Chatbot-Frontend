import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const leadsApi = {
  list: (params) => httpClient.get(API_ENDPOINTS.LEADS.LIST, { params }),
  detail: (id) => httpClient.get(API_ENDPOINTS.LEADS.DETAIL(id)),
  updateStatus: (id, status) => httpClient.patch(API_ENDPOINTS.LEADS.STATUS(id), { status }),
  updateNotes: (id, notes) => httpClient.patch(API_ENDPOINTS.LEADS.NOTES(id), { notes }),
  followups: (id) => httpClient.get(API_ENDPOINTS.LEADS.FOLLOWUPS(id)),
};

