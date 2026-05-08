import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import CustomerDashboard from "./pages/CustomerDashboard.jsx";
import WorkerDashboard from "./pages/WorkerDashboard.jsx";
import WorkerDetail from "./pages/WorkerDetail.jsx";
import Predict from "./pages/Predict.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="container section text-center muted">Loading...</div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    return (
      <Navigate
        to={user.role === "worker" ? "/worker/dashboard" : "/dashboard"}
        replace
      />
    );
  }
  return children;
}

function DashboardRedirect() {
  const { user, loading } = useAuth();
  if (loading)
    return <div className="container section text-center muted">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "worker" ? (
    <Navigate to="/worker/dashboard" replace />
  ) : (
    <Navigate to="/dashboard" replace />
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/workers/:id" element={<WorkerDetail />} />
          <Route
            path="/predict"
            element={
              <ProtectedRoute>
                <Predict />
              </ProtectedRoute>
            }
          />
          <Route path="/me" element={<DashboardRedirect />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/worker/dashboard"
            element={
              <ProtectedRoute role="worker">
                <WorkerDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
