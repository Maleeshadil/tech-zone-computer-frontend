import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import LoadingAnimation from "../components/LoadingAnimation.jsx";

import React from "react";

const PublicRoute = () => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return <LoadingAnimation info="Loading..." />;
  }

  if (user) {
    const isAdminUser = Boolean(user.isAdmin || user.role === "admin");
    return <Navigate to={isAdminUser ? "/admin/dashboard" : "/"} replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
