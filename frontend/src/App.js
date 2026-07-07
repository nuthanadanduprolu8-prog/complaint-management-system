import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { ThemeModeProvider } from './context/ThemeModeContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ErrorBoundary from './components/ErrorBoundary';
import PrivateRoute from './routes/PrivateRoute';
import DashboardLayout from './layouts/DashboardLayout';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import ComplaintFormPage from './pages/ComplaintFormPage';
import ComplaintDetailsPage from './pages/ComplaintDetailsPage';
import AgentDashboard from './pages/AgentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import ManageAgentsPage from './pages/admin/ManageAgentsPage';
import AllComplaintsPage from './pages/admin/AllComplaintsPage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import ProfilePage from './pages/ProfilePage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import ServerErrorPage from './pages/ServerErrorPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <ThemeModeProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <AuthProvider>
            <NotificationProvider>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/unauthorized" element={<UnauthorizedPage />} />
                <Route path="/500" element={<ServerErrorPage />} />

                {/* Shared authenticated layout */}
                <Route element={<PrivateRoute />}>
                  <Route element={<DashboardLayout />}>
                    <Route path="/profile" element={<ProfilePage />} />

                    {/* USER routes */}
                    <Route element={<PrivateRoute allowedRoles={['USER']} />}>
                      <Route path="/dashboard" element={<UserDashboard />} />
                      <Route path="/dashboard/new-complaint" element={<ComplaintFormPage />} />
                      <Route path="/dashboard/complaint/:id" element={<ComplaintDetailsPage />} />
                    </Route>

                    {/* AGENT routes */}
                    <Route element={<PrivateRoute allowedRoles={['AGENT']} />}>
                      <Route path="/agent" element={<AgentDashboard />} />
                      <Route path="/agent/complaint/:id" element={<ComplaintDetailsPage />} />
                    </Route>

                    {/* ADMIN routes */}
                    <Route element={<PrivateRoute allowedRoles={['ADMIN']} />}>
                      <Route path="/admin" element={<AdminDashboard />} />
                      <Route path="/admin/users" element={<ManageUsersPage />} />
                      <Route path="/admin/agents" element={<ManageAgentsPage />} />
                      <Route path="/admin/complaints" element={<AllComplaintsPage />} />
                      <Route path="/admin/complaints/:id" element={<ComplaintDetailsPage />} />
                      <Route path="/admin/analytics" element={<AnalyticsPage />} />
                    </Route>
                  </Route>
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              <ToastContainer position="top-right" autoClose={3000} />
            </NotificationProvider>
          </AuthProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </ThemeModeProvider>
  );
}

export default App;
