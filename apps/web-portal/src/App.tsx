import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, ProtectedRoute, ROLE_HOME_ROUTE, useAuth } from "@generick/shared";
import Login from "./pages/Login";
import PortalPlaceholder from "./pages/PortalPlaceholder";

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
                <PortalPlaceholder title="Clinic staff portal" note="Patient search and screening records will appear here." />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <PortalPlaceholder title="Administrator portal" note="Staff accounts, audit logs and system monitoring will appear here." />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
