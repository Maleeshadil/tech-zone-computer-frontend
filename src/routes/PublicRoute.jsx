import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext.js";
import LoadingAnimation from "../components/LoadingAnimation.jsx";

import React from "react";

const PublicRoute = () => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return <LoadingAnimation info="Loading..." />;
  }

  return user ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;
