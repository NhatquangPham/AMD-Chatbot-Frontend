import { leadsApi } from "../../api/leadsApi";
import { normalizeList, unwrapApiResponse } from "../../api/responseAdapters";
import { shouldUseMock } from "../../config/appConfig";
import { mockLeads } from "../../mocks/leads.mock";
import { mockFollowUps } from "../../mocks/followups.mock";

let leads = structuredClone(mockLeads);
const wait = (ms = 420) => new Promise((resolve) => window.setTimeout(resolve, ms));

function normalizeLead(lead) {
  return {
    ...lead,
    project_type: lead.project_type || lead.projectType || lead.fields?.project_type || "",
    created_at: lead.created_at || lead.createdAt || new Date().toISOString(),
    next_followup_at: lead.next_followup_at || lead.nextFollowupAt || null,
    notes: lead.notes || "",
    fields: lead.fields || {},
    chat_log: lead.chat_log || lead.chatLog || [],
  };
}

function filterMockLeads(items, params = {}) {
  const search = (params.search || "").toLowerCase();
  return items
    .filter((lead) => !params.status || params.status === "ALL" || lead.status === params.status)
    .filter((lead) => `${lead.name} ${lead.contact} ${lead.project_type} ${lead.id}`.toLowerCase().includes(search))
    .sort((a, b) => params.sort === "oldest"
      ? new Date(a.created_at) - new Date(b.created_at)
      : new Date(b.created_at) - new Date(a.created_at));
}

export async function listLeads(params = {}) {
  if (!shouldUseMock("leads")) {
    return normalizeList(await leadsApi.list(params)).map(normalizeLead);
  }
  await wait();
  return filterMockLeads(structuredClone(leads).map(normalizeLead), params);
}

export async function getLead(id) {
  if (!shouldUseMock("leads")) {
    const response = unwrapApiResponse(await leadsApi.detail(id));
    return normalizeLead(response.lead || response);
  }
  await wait();
  const lead = leads.find((item) => item.id === id);
  if (!lead) throw new Error("Không tìm thấy lead.");
  return normalizeLead(structuredClone(lead));
}

export async function updateLeadStatus(id, status) {
  if (!shouldUseMock("leads")) {
    const response = unwrapApiResponse(await leadsApi.updateStatus(id, status));
    return response?.lead || response?.id ? normalizeLead(response.lead || response) : getLead(id);
  }
  await wait();
  leads = leads.map((lead) => lead.id === id ? { ...lead, status } : lead);
  return getLead(id);
}

export async function updateLeadNotes(id, notes) {
  if (!shouldUseMock("leads")) {
    const response = unwrapApiResponse(await leadsApi.updateNotes(id, notes));
    return response?.lead || response?.id ? normalizeLead(response.lead || response) : getLead(id);
  }
  await wait();
  leads = leads.map((lead) => lead.id === id ? { ...lead, notes } : lead);
  return getLead(id);
}

export async function getLeadFollowUps(id) {
  if (!shouldUseMock("leads")) return normalizeList(await leadsApi.followups(id));
  await wait(260);
  return structuredClone(mockFollowUps.filter((item) => item.lead_id === id));
}
