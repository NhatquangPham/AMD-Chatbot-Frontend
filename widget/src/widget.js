import widgetCss from "./widget.css?inline";
import { loadRuntimeConfig } from "./api";
import { resolveConfig } from "./config";
import { createWidgetRoot, injectStyles } from "./dom";
import { bindWidgetEvents } from "./events";
import { renderWidget } from "./render";
import { createInitialState } from "./state";

function initAMDChatbotWidget() {
  injectStyles(widgetCss);
  const root = createWidgetRoot();
  const embedConfig = window.AMDChatbotConfig || {};
  const state = createInitialState(embedConfig);

  const rerender = () => {
    renderWidget(root, state);
    bindWidgetEvents(root, state, rerender);
  };

  rerender();

  const applyRuntimeConfig = async () => {
    const previousWelcome = state.config.welcomeMessage;
    const runtimeConfig = await loadRuntimeConfig(state.config);
    if (!Object.keys(runtimeConfig).length) return;
    state.config = resolveConfig(state.config, runtimeConfig);
    if (!state.hasStoredMessages && state.messages[0]?.content === previousWelcome) {
      state.messages[0] = { ...state.messages[0], content: state.config.welcomeMessage };
    }
    rerender();
  };

  applyRuntimeConfig();

  window.AMDChatbotWidget = {
    open: () => { state.isOpen = true; rerender(); },
    close: () => { state.isOpen = false; rerender(); },
    reloadConfig: applyRuntimeConfig,
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAMDChatbotWidget, { once: true });
} else {
  initAMDChatbotWidget();
}
