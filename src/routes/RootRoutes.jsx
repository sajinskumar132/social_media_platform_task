import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import PublicRoutes from "./PublicRoutes";
import LoginPage from "../pages/auth_page/login_page/LoginPage";
import SignUpPage from "../pages/auth_page/signup_page/SignUpPage";
import PrivateRoutes from "./PrivateRoutes";
import HomePageLayout from "../pages/home_pages/HomePageLayout";
import FeedPage from "../pages/home_pages/sub_pages/feed_page/FeedPage";

function RootRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      {/* Public Routes */}
      <Route element={<PublicRoutes />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Route>

      {/* Private Routes */}
      <Route element={<PrivateRoutes />}>
        <Route path="/home_page" element={<HomePageLayout />}>
          <Route index element={<Navigate to="feed" replace />} />
          <Route path="feed" element={<FeedPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default RootRoutes;
