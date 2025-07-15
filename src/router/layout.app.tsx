import { lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const LandingRoute = lazy(() => import("./landing/landing.routes"));
const AuthRoutes = lazy(() => import("./auth/auth.routes"));
const PrivateRoutes = lazy(() => import("./private/private.routes"));
const NotFound = lazy(() => import("@pages/assets/notFound"));

export const Layout = () => {
  return (
    <main className="w-full min-h-svh flex flex-col items-center justify-between bg-white ml:bg-neutral-10">
      <Router>
        <Routes>
          <Route key="landing" path="/*" element={<LandingRoute />} />
          <Route key="auth" path="/auth/*" element={<AuthRoutes />} />
          <Route
            key="private"
            path="/accounting/*"
            element={<PrivateRoutes />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </main>
  );
};
