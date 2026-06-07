import { followupApi } from "../../api/followupApi";
import { normalizeList, unwrapApiResponse } from "../../api/responseAdapters";
import { shouldUseMock } from "../../config/appConfig";
import { mockFollowUps } from "../../mocks/followups.mock";

let followups = structuredClone(mockFollowUps);
const wait = (ms = 380) => new Promise((resolve) => window.setTimeout(resolve, ms));

function normalizeFollowUp(item) {
  return {
    ...item,
    lead_id: item.lead_id || item.leadId,
    lead_name: item.lead_name || item.leadName || item.lead?.name || "Lead",
    scheduled: item.scheduled || item.scheduled_at || item.scheduledAt,
    result_note: item.result_note || item.resultNote || "",
  };
}

export async function listFollowUps(params = {}) {
  if (!shouldUseMock("followups")) return normalizeList(await followupApi.list(params)).map(normalizeFollowUp);
  await wait();
  const search = (params.search || "").toLowerCase();
  return structuredClone(followups)
    .map(normalizeFollowUp)
    .filter((item) => !params.lead_id || item.lead_id === params.lead_id)
    .filter((item) => !params.status || params.status === "ALL" || item.status === params.status)
    .filter((item) => `${item.id} ${item.lead_name} ${item.type}`.toLowerCase().includes(search));
}

export async function createFollowUp(payload) {
  if (!shouldUseMock("followups")) {
    const response = unwrapApiResponse(await followupApi.create(payload));
    return normalizeFollowUp(response.followup || response.follow_up || response);
  }
  await wait();
  const followup = normalizeFollowUp({
    id: `FU-${Date.now().toString().slice(-6)}`,
    lead_id: payload.lead_id,
    lead_name: payload.lead_name,
    type: payload.type,
    scheduled: payload.scheduled,
    status: payload.status || "pending",
    result_note: payload.result_note || "",
  });
  followups = [followup, ...followups];
  return structuredClone(followup);
}

export async function updateFollowUpResult(id, payload) {
  if (!shouldUseMock("followups")) {
    const response = unwrapApiResponse(await followupApi.updateResult(id, payload));
    return normalizeFollowUp(response.followup || response.follow_up || response);
  }
  await wait();
  followups = followups.map((item) => item.id === id ? { ...item, ...payload } : item);
  return structuredClone(followups.find((item) => item.id === id));
}
