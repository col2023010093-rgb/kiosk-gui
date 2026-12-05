import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, ProtectedRoute, ROLE_HOME_ROUTE, useAuth } from "@generick/shared";
import PortalLayout from "./layouts/PortalLayout";
import Login from "./pages/Login";
import PortalPlaceholder from "./pages/PortalPlaceholder";
import ComingSoon from "./pages/ComingSoon";
import Patients from "./pages/staff/Patients";
import RegisterPatient from "./pages/staff/RegisterPatient";
import Measurements from "./pages/staff/Measurements";
import Users from "./pages/admin/Users";

function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return null;
  return <Navigate to={user ? ROLE_HOME_ROUTE[user.role] : "/login"} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["user"]}>
                <PortalPlaceholder title="Patient portal" note="Your screening results and history will appear here." />
              </ProtectedRoute>
            }
          />

          <Route
            path="/staff"
            element={
              <ProtectedRoute allowedRoles={["clinic_staff", "admin"]}>
                <PortalLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="patients" replace />} />
            <Route path="patients" element={<Patients />} />
            <Route path="register" element={<RegisterPatient />} />
            <Route path="measurements" element={<Measurements />} />
            <Route path="reports" element={<ComingSoon title="Reports" />} />
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <PortalLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="users" replace />} />
            <Route path="users" element={<Users />} />
            <Route path="staff-accounts" element={<ComingSoon title="Staff Accounts" />} />
            <Route path="reports" element={<ComingSoon title="Reports" />} />
            <Route path="settings" element={<ComingSoon title="Settings" />} />
            <Route path="logs" element={<ComingSoon title="System Logs" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
