import { Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import { useAuth } from "./context/AuthContext";

function App() {
  const { user, token } = useAuth();
  const isAdmin = Boolean(token && user?.role === "admin");

  return (
    <Routes>
      {/* Dedicated Admin Login Routes */}
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin-login" element={<AdminLogin />} />

      {/* Main Admin Dashboard or Login */}
      <Route
        path="/"
        element={isAdmin ? <AdminDashboard /> : <AdminLogin />}
      />
      <Route
        path="/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/admin"
        element={isAdmin ? <AdminDashboard /> : <AdminLogin />}
      />

      {/* Catch-all redirect to / */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
