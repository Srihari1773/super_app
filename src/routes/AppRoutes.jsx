import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";

// Guard to prevent registered users from going back to register form
export const RegisterGuard = ({ children }) => {
  const user = useStore((state) => state.user);
  const isRegistered = user && user.name && user.username && user.email && user.mobile;

  if (isRegistered) {
    return <Navigate to="/categories" replace />;
  }
  return children;
};

// Guard to prevent accessing categories without registration details
export const CategoriesGuard = ({ children }) => {
  const user = useStore((state) => state.user);
  const isRegistered = user && user.name && user.username && user.email && user.mobile;

  if (!isRegistered) {
    return <Navigate to="/" replace />;
  }
  return children;
};

// Guard to prevent accessing dashboard/movies without minimum 3 categories selected
export const DashboardGuard = ({ children }) => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
  
  const isRegistered = user && user.name && user.username && user.email && user.mobile;
  const isCategoriesValid = categories && categories.length >= 3;

  if (!isRegistered) {
    return <Navigate to="/" replace />;
  }
  if (!isCategoriesValid) {
    return <Navigate to="/categories" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RegisterGuard>
            <Register />
          </RegisterGuard>
        }
      />
      <Route
        path="/categories"
        element={
          <CategoriesGuard>
            <Categories />
          </CategoriesGuard>
        }
      />
      <Route
        path="/dashboard"
        element={
          <DashboardGuard>
            <Dashboard />
          </DashboardGuard>
        }
      />
      <Route
        path="/movies"
        element={
          <DashboardGuard>
            <Movies />
          </DashboardGuard>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
