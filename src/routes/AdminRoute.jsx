import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import LoadingAnimation from "../components/LoadingAnimation.jsx";

const AdminRoute = () => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return <LoadingAnimation info="Loading..." />;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const isAdminUser = Boolean(user.isAdmin || user.role === "admin");
  return isAdminUser ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;
