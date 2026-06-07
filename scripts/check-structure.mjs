import { existsSync } from "node:fs";
import { resolve } from "node:path";

const required = [
  "README.md",
  ".env.example",
  "pnpm-workspace.yaml",
  "backend/README.md",
  "admin/package.json",
  "admin/src/api/endpoints.js",
  "admin/src/routes/AppRoutes.jsx",
  "admin/src/layouts/DashboardLayout.jsx",
  "admin/src/pages/KnowledgeBasePage.jsx",
  "admin/src/pages/LeadsPage.jsx",
  "admin/src/pages/LeadDetailPage.jsx",
  "admin/src/pages/FollowUpPage.jsx",
  "admin/src/pages/SettingsPage.jsx",
  "admin/src/pages/WidgetPreviewPage.jsx",
  "admin/src/api/notificationsApi.js",
  "admin/src/mocks/documents.mock.js",
  "admin/src/mocks/leads.mock.js",
  "admin/src/mocks/followups.mock.js",
  "admin/src/mocks/notifications.mock.js",
  "admin/src/mocks/settings.mock.js",
  "admin/src/features/notifications/NotificationBell.jsx",
  "admin/src/features/notifications/notificationService.js",
  "widget/package.json",
  "widget/src/widget.js",
  "widget/src/widget.css",
  "widget/demo.html",
  "docs/PROJECT_OVERVIEW.md",
  "docs/SYSTEM_ARCHITECTURE.md",
  "docs/FRONTEND_ARCHITECTURE.md",
  "docs/UI_REQUIREMENTS.md",
  "docs/API_CONTRACT.md",
  "docs/openapi.yaml",
  "docs/EMBED_GUIDE.md",
  "docs/ADMIN_USER_GUIDE.md",
  "docs/WEEKLY_PLAN.md",
  "docs/ACCEPTANCE_CHECKLIST.md",
  "docs/TESTING_CHECKLIST.md",
  "examples/minimal-embed-demo.html",
  "examples/amd-website-demo.html",
  "playwright.config.mjs",
  "tests/e2e/helpers.js",
  "tests/e2e/admin-foundation.spec.js",
  "tests/e2e/leads-settings-followups.spec.js",
  "tests/e2e/widget.spec.js",
  "tests/e2e/responsive.spec.js",
  "scripts/frontend-smoke.mjs",
];

const missing = required.filter((item) => !existsSync(resolve(item)));
if (missing.length) {
  console.error("Missing required paths:");
  missing.forEach((item) => console.error(`- ${item}`));
  process.exit(1);
}

console.log(`Structure check passed: ${required.length} required paths found.`);
