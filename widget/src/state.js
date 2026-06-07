import { MESSAGE_ROLE } from "./constants";
import { resolveConfig } from "./config";
import { loadSession } from "./storage";
import { createId } from "./utils";

export function createInitialState(configSource = {}) {
  const config = resolveConfig(configSource);
  const stored = loadSession();
  const hasStoredMessages = Boolean(stored?.messages?.length);
  return {
    isOpen: false,
    isLoading: false,
    error: "",
    handoff: Boolean(stored?.handoff),
    leadState: stored?.leadState || "IDLE",
    collectedFields: stored?.collectedFields || {},
    hasStoredMessages,
    sessionId: stored?.sessionId || createId("sess"),
    config,
    messages: hasStoredMessages ? stored.messages : [{
      role: MESSAGE_ROLE.BOT,
      content: config.welcomeMessage,
      timestamp: new Date().toISOString(),
    }],
  };
}
