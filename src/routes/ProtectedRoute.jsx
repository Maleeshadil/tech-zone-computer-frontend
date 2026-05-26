import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import LoadingAnimation from "../components/LoadingAnimation.jsx";

const ProtectedRoute = () => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return <LoadingAnimation info="Loading..." />;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
