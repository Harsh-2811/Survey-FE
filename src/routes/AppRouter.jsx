import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import ErrorBoundary from '@/components/common/ErrorBoundary';

import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';
import SurveyListPage from '@/features/surveys/pages/SurveyListPage';
import SurveyDetailPage from '@/features/surveys/pages/SurveyDetailPage';
import PublicSurveyPage from '@/features/responses/pages/PublicSurveyPage';
import AnalyticsDashboardPage from '@/features/analytics/pages/AnalyticsDashboardPage';
import AnalyticsListPage from '@/features/analytics/pages/AnalyticsListPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/s/:shareId" element={<PublicSurveyPage />} />

          {/* Authenticated routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/surveys" element={<SurveyListPage />} />
            <Route path="/surveys/:id" element={<SurveyDetailPage />} />
            <Route path="/analytics" element={<AnalyticsListPage />} />
            <Route path="/analytics/:surveyId" element={<AnalyticsDashboardPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/surveys" replace />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
