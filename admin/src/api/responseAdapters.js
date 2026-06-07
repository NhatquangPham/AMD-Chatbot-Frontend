export function unwrapApiResponse(response) {
  if (response && typeof response === "object") {
    if ("data" in response && response.data !== undefined) return response.data;
    if ("result" in response && response.result !== undefined) return response.result;
  }
  return response;
}

export function normalizeCollection(response, candidateKeys = []) {
  const data = unwrapApiResponse(response);
  if (Array.isArray(data)) {
    return { items: data, total: data.length, page: 1, limit: data.length };
  }

  const keys = ["items", "results", "records", "documents", "leads", "followups", "follow_ups", ...candidateKeys];
  const items = keys.map((key) => data?.[key]).find(Array.isArray) || [];

  return {
    items,
    total: data?.total ?? data?.count ?? items.length,
    page: data?.page ?? 1,
    limit: data?.limit ?? items.length,
  };
}

export function normalizeList(response, candidateKeys) {
  return normalizeCollection(response, candidateKeys).items;
}
