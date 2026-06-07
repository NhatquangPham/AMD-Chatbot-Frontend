import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (path) => readFileSync(resolve(path), "utf8");

const checks = [
  {
    name: "Admin dashboard readiness panel is not present",
    pass: () => !existsSync(resolve("admin/src/features/readiness/InternBReadinessPanel.jsx"))
      && !read("admin/src/pages/DashboardHomePage.jsx").includes("InternBReadinessPanel"),
  },
  {
    name: "Week 1 admin login is implemented",
    pass: () => existsSync(resolve("admin/src/pages/LoginPage.jsx"))
      && read("admin/src/routes/ProtectedRoute.jsx").includes("Navigate")
      && read("admin/src/features/auth/AuthContext.jsx").includes("amd-admin-auth-expired"),
  },
  {
    name: "Week 2 knowledge base UI has upload/list/delete/reindex/chunks",
    pass: () => read("admin/src/pages/KnowledgeBasePage.jsx").includes("uploadDocument")
      && read("admin/src/pages/KnowledgeBasePage.jsx").includes("deleteDocument")
      && read("admin/src/pages/KnowledgeBasePage.jsx").includes("reindexDocument")
      && read("admin/src/pages/KnowledgeBasePage.jsx").includes("getDocumentChunks")
      && read("admin/src/pages/KnowledgeBasePage.jsx").includes("current.document?.id !== document.id"),
  },
  {
    name: "Week 3 lead management UI has list/detail/status/notes/chat log",
    pass: () => read("admin/src/pages/LeadsPage.jsx").includes("LeadFilterBar")
      && read("admin/src/pages/LeadDetailPage.jsx").includes("updateLeadStatus")
      && read("admin/src/pages/LeadDetailPage.jsx").includes("updateLeadNotes")
      && read("admin/src/pages/LeadDetailPage.jsx").includes("ChatLogViewer"),
  },
  {
    name: "Week 4 settings UI has chatbot/email/lead fields/test notification",
    pass: () => read("admin/src/pages/SettingsPage.jsx").includes("EmailNotificationSettingsTab")
      && read("admin/src/pages/SettingsPage.jsx").includes("LeadFieldsSettingsTab")
      && read("admin/src/pages/SettingsPage.jsx").includes("testEmailNotification")
      && read("admin/src/api/endpoints.js").includes("EMAIL_TEST"),
  },
  {
    name: "Week 5 follow-up UI has rules/page/result/manual create hook",
    pass: () => read("admin/src/pages/SettingsPage.jsx").includes("FollowUpRulesSettingsTab")
      && read("admin/src/pages/FollowUpPage.jsx").includes("FollowUpResultEditor")
      && read("admin/src/features/followups/followupService.js").includes("createFollowUp")
      && read("admin/src/api/endpoints.js").includes('CREATE: "/follow-ups"'),
  },
  {
    name: "Widget supports runtime config, reset, fallback mode and lead states",
    pass: () => read("widget/src/widget.js").includes("loadRuntimeConfig")
      && read("widget/src/templates.js").includes("amd-chatbot-reset")
      && read("widget/src/config.js").includes("fallbackMode")
      && read("widget/src/api.js").includes("COLLECTING")
      && read("widget/src/events.js").includes('source: "widget"')
      && read("widget/index.html").includes("/demo.html"),
  },
  {
    name: "Contracts include frontend API hooks needed by Intern A",
    pass: () => read("docs/API_CONTRACT.md").includes("POST /follow-ups")
      && read("docs/API_CONTRACT.md").includes("POST /settings/email-notification/test")
      && read("docs/openapi.yaml").includes("/settings/email-notification/test:")
      && read("docs/openapi.yaml").includes("CreateFollowUpRequest"),
  },
  {
    name: "E2E coverage exists for Week 1-5 frontend flows",
    pass: () => existsSync(resolve("playwright.config.mjs"))
      && read("package.json").includes('"test:e2e"')
      && read("tests/e2e/admin-foundation.spec.js").includes("knowledge base upload")
      && read("tests/e2e/admin-foundation.spec.js").includes("Lead mới từ widget")
      && read("tests/e2e/leads-settings-followups.spec.js").includes("manual follow-up job")
      && read("tests/e2e/widget.spec.js").includes("/chat/message")
      && read("tests/e2e/widget.spec.js").includes("fallback mode")
      && read("tests/e2e/responsive.spec.js").includes("horizontal document overflow"),
  },
  {
    name: "Settings list tabs have explicit empty states",
    pass: () => read("admin/src/features/settings/LeadFieldsSettingsTab.jsx").includes("Chưa có lead field")
      && read("admin/src/features/settings/FollowUpRulesSettingsTab.jsx").includes("Chưa có follow-up rule"),
  },
  {
    name: "Topbar notifications have dropdown, mock/API hooks and read actions",
    pass: () => read("admin/src/components/layout/Topbar.jsx").includes("NotificationBell")
      && read("admin/src/features/notifications/NotificationBell.jsx").includes("markAllNotificationsRead")
      && read("admin/src/features/notifications/notificationService.js").includes("markNotificationRead")
      && read("admin/src/api/endpoints.js").includes("NOTIFICATIONS")
      && read("admin/src/config/appConfig.js").includes("notifications: moduleMockMode"),
  },
  {
    name: "Backend-offline widget mode is available for real /chat/message testing",
    pass: () => read("widget/src/config.js").includes("fallbackMode")
      && read("widget/src/api.js").includes('fallbackMode === "off"')
      && read("docs/EMBED_GUIDE.md").includes("fallbackMode")
      && read("widget/README.md").includes("fallbackMode"),
  },
];

const failures = checks.filter((check) => !check.pass());

if (failures.length) {
  console.error("Frontend smoke check failed:");
  failures.forEach((failure) => console.error(`- ${failure.name}`));
  process.exit(1);
}

console.log(`Frontend smoke check passed: ${checks.length} checks.`);
