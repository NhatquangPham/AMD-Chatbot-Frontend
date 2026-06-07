export function renderTemplatePreview(template = "", values = {}) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] ?? `{{${key}}}`);
}

export function templatePlaceholders(template = "") {
  return [...template.matchAll(/\{\{(\w+)\}\}/g)].map((match) => match[1]);
}

