import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowed = [], children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Still loading Firebase auth → show loader
  if (loading) return <div className="p-6">Loading...</div>;

  // Not logged in
  if (!user)
    return <Navigate to="/admin-login" replace state={{ from: location }} />;

  // Check allowed roles
  if (allowed.length && !allowed.includes(user.role)) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default ProtectedRoute;
