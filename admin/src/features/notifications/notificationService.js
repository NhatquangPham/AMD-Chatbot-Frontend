import { notificationsApi } from "../../api/notificationsApi";
import { normalizeList, unwrapApiResponse } from "../../api/responseAdapters";
import { shouldUseMock } from "../../config/appConfig";
import { mockNotifications } from "../../mocks/notifications.mock";

const storageKey = "amd_admin_notifications";
const wait = (ms = 260) => new Promise((resolve) => window.setTimeout(resolve, ms));

function normalizeNotification(item) {
  return {
    ...item,
    id: item.id,
    type: item.type || item.category || "system",
    title: item.title || "Thông báo",
    message: item.message || item.description || "",
    href: item.href || item.url || "",
    created_at: item.created_at || item.createdAt || new Date().toISOString(),
    read: Boolean(item.read ?? item.is_read),
  };
}

function sortNotifications(items) {
  return items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

function readStoredNotifications() {
  try {
    const stored = window.localStorage.getItem(storageKey);
    const parsed = stored ? JSON.parse(stored) : null;
    return Array.isArray(parsed) ? parsed.map(normalizeNotification) : structuredClone(mockNotifications);
  } catch {
    return structuredClone(mockNotifications);
  }
}

function persistNotifications(items) {
  window.localStorage.setItem(storageKey, JSON.stringify(items));
}

let notifications = readStoredNotifications();

export async function listNotifications() {
  if (!shouldUseMock("notifications")) {
    return sortNotifications(normalizeList(await notificationsApi.list(), ["notifications"]).map(normalizeNotification));
  }
  await wait();
  return structuredClone(sortNotifications(notifications.map(normalizeNotification)));
}

export async function markNotificationRead(id) {
  if (!shouldUseMock("notifications")) {
    const response = unwrapApiResponse(await notificationsApi.markRead(id));
    return normalizeNotification(response.notification || response);
  }
  await wait(160);
  notifications = notifications.map((item) => item.id === id ? { ...item, read: true } : item);
  persistNotifications(notifications);
  return structuredClone(notifications.find((item) => item.id === id));
}

export async function markAllNotificationsRead() {
  if (!shouldUseMock("notifications")) {
    const response = unwrapApiResponse(await notificationsApi.markAllRead());
    return normalizeList(response, ["notifications"]).map(normalizeNotification);
  }
  await wait(160);
  notifications = notifications.map((item) => ({ ...item, read: true }));
  persistNotifications(notifications);
  return structuredClone(notifications);
}
