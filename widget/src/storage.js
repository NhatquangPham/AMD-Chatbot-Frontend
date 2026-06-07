import { SESSION_KEY } from "./constants";

export function loadSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(state) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
      sessionId: state.sessionId,
      messages: state.messages.slice(-30),
      handoff: state.handoff,
      leadState: state.leadState,
      collectedFields: state.collectedFields,
    }));
  } catch {
    // Storage is optional; the widget continues without persistence.
  }
}

export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage is optional; the widget continues without persistence.
  }
}
