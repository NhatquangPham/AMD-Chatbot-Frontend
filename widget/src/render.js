import { scrollMessages } from "./dom";
import { widgetTemplate } from "./templates";

export function renderWidget(root, state) {
  root.innerHTML = widgetTemplate(state);
  scrollMessages(root);
}

