import { Outlet, Navigate } from "react-router-dom";

function ProtectedRoutes() {
  // const user = localStorage.getItem("userToken");
  const user = null;

  return user ? <Outlet /> : <Navigate to="/login" />;
}

export default ProtectedRoutes;
