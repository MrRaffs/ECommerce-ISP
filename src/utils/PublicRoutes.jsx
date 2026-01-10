import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function PublicRoutes({ children }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    // Redirect to home/dashboard if already logged in
    return <Navigate to="/home" replace />;
  }
  return children;
}

export default PublicRoutes;
