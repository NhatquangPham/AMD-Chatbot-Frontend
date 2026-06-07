import { API_ENDPOINTS } from "./endpoints";
import { httpClient } from "./httpClient";

export const documentsApi = {
  list: (params) => httpClient.get(API_ENDPOINTS.DOCUMENTS.LIST, { params }),
  upload: (formData) => httpClient.post(API_ENDPOINTS.DOCUMENTS.UPLOAD, formData),
  remove: (id) => httpClient.delete(API_ENDPOINTS.DOCUMENTS.DELETE(id)),
  reindex: (id) => httpClient.post(API_ENDPOINTS.DOCUMENTS.REINDEX(id)),
  chunks: (id) => httpClient.get(API_ENDPOINTS.DOCUMENTS.CHUNKS(id)),
};
