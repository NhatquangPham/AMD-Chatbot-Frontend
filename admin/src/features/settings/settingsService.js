import { settingsApi } from "../../api/settingsApi";
import { unwrapApiResponse } from "../../api/responseAdapters";
import { shouldUseMock } from "../../config/appConfig";
import { mockSettings } from "../../mocks/settings.mock";

let settings = structuredClone(mockSettings);
const wait = (ms = 420) => new Promise((resolve) => window.setTimeout(resolve, ms));

function normalizeSettings(value) {
  const response = unwrapApiResponse(value);
  return {
    chatbot: response.chatbot || structuredClone(mockSettings.chatbot),
    lead_fields: response.lead_fields || response.leadFields || [],
    email_notification: response.email_notification || response.emailNotification || structuredClone(mockSettings.email_notification),
    followup_rules: response.followup_rules || response.followupRules || [],
    integrations: response.integrations || structuredClone(mockSettings.integrations),
  };
}

export async function getSettings() {
  if (!shouldUseMock("settings")) return normalizeSettings(await settingsApi.get());
  await wait();
  return normalizeSettings(structuredClone(settings));
}

export async function updateSettingsSection(section, value) {
  if (!shouldUseMock("settings")) {
    const requests = {
      chatbot: settingsApi.updateChatbot,
      lead_fields: settingsApi.updateLeadFields,
      email_notification: settingsApi.updateEmail,
    };
    const response = unwrapApiResponse(await requests[section]?.(value));
    return response?.[section] || response;
  }
  await wait();
  settings = { ...settings, [section]: structuredClone(value) };
  return structuredClone(settings[section]);
}

export async function testEmailNotification(value) {
  if (!shouldUseMock("settings")) {
    const response = unwrapApiResponse(await settingsApi.testEmail(value));
    return response;
  }
  await wait();
  return {
    ok: true,
    message: `Mock test email queued for ${value.receiver_email}`,
  };
}

export async function updateFollowUpRules(rules) {
  if (!shouldUseMock("settings")) {
    const response = unwrapApiResponse(await settingsApi.replaceRules(rules));
    return response.followup_rules || response.followupRules || response.rules || rules;
  }
  await wait();
  settings = { ...settings, followup_rules: structuredClone(rules) };
  return structuredClone(settings.followup_rules);
}
