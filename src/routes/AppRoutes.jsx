import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { LandingPage } from '../pages/landing/LandingPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { SessionExpiredPage, ServerErrorPage } from '../pages/auth/SessionExpiredPage';
import { UnauthorizedPage } from '../pages/auth/UnauthorizedPage';
import { NotFoundPage } from '../pages/auth/NotFoundPage';

import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { AllDocumentsPage } from '../pages/documents/AllDocumentsPage';
import { MyDocumentsPage, SharedDocumentsPage } from '../pages/documents/MyDocumentsPage';
import { UploadDocumentPage } from '../pages/documents/UploadDocumentPage';
import { TrashDocumentsPage } from '../pages/documents/TrashDocumentsPage';
import { UsersListPage } from '../pages/users/UsersListPage';
import { RoleManagementPage } from '../pages/roles/RoleManagementPage';
import { AuditLogsPage } from '../pages/audit/AuditLogsPage';
import { AnalyticsPage } from '../pages/analytics/AnalyticsPage';
import { NotificationsPage } from '../pages/notifications/NotificationsPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { SettingsPage } from '../pages/settings/SettingsPage';

import { ProtectedRoute } from './ProtectedRoute';
import { RoleGuard } from './RoleGuard';
import { ROLES } from '../constants/roles';

export function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/session-expired" element={<SessionExpiredPage />} />
      <Route path="/server-error" element={<ServerErrorPage />} />

      {/* Protected App Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="documents" element={<AllDocumentsPage />} />
          <Route path="documents/my" element={<MyDocumentsPage />} />
          <Route path="documents/shared" element={<SharedDocumentsPage />} />
          <Route path="documents/upload" element={<UploadDocumentPage />} />
          <Route path="documents/trash" element={<TrashDocumentsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />

          {/* Admin & Manager Restricted Routes */}
          <Route element={<RoleGuard allowedRoles={[ROLES.ADMIN, ROLES.MANAGER]} />}>
            <Route path="audit" element={<AuditLogsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
          </Route>

          {/* Admin Only Routes */}
          <Route element={<RoleGuard allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="users" element={<UsersListPage />} />
            <Route path="roles" element={<RoleManagementPage />} />
          </Route>
        </Route>
      </Route>

      {/* Catch-all 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
