import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getLocalStorageData } from "../helpers/LocalStorageHelper";

function PrivateRoutes() {
  const isAuthenticated = getLocalStorageData();
 return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default PrivateRoutes;
