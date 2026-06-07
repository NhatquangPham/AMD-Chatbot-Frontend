import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHomePage from "../pages/DashboardHomePage";
import FollowUpPage from "../pages/FollowUpPage";
import KnowledgeBasePage from "../pages/KnowledgeBasePage";
import LeadDetailPage from "../pages/LeadDetailPage";
import LeadsPage from "../pages/LeadsPage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import SettingsPage from "../pages/SettingsPage";
import WidgetPreviewPage from "../pages/WidgetPreviewPage";
import ProtectedRoute from "./ProtectedRoute";
import { ROUTES } from "./routePaths";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.DASHBOARD} element={<DashboardHomePage />} />
        <Route path={ROUTES.KNOWLEDGE_BASE} element={<KnowledgeBasePage />} />
        <Route path={ROUTES.LEADS} element={<LeadsPage />} />
        <Route path={ROUTES.LEAD_DETAIL} element={<LeadDetailPage />} />
        <Route path={ROUTES.FOLLOWUPS} element={<FollowUpPage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        <Route path={ROUTES.WIDGET_PREVIEW} element={<WidgetPreviewPage />} />
      </Route>

      <Route path="/dashboard" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

