import React from "react";
import { getLocalStorageData } from "../helpers/LocalStorageHelper";
import { Navigate, Outlet } from "react-router-dom";

function PublicRoutes() {
  const isAuthenticated = getLocalStorageData();

  return !isAuthenticated ? <Outlet /> : <Navigate to="/home_page" replace />;
}

export default PublicRoutes;
