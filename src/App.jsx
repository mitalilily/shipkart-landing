import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import HomePage from "./pages/HomePage";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import VolumetricCalculatorPage from "./pages/VolumetricCalculatorPage";
import WeightCalculatorPage from "./pages/WeightCalculatorPage";

function ScrollRestoration() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");

      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);

  return null;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      {isLoading ? (
        <div className="app-loader">
          <div className="app-loader__ring" />
          <div className="app-loader__logo" />
          <p className="app-loader__text">Loading Courier Cart</p>
        </div>
      ) : null}
      <ScrollRestoration />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<OrderTrackingPage />} path="/order-tracking" />
        <Route element={<VolumetricCalculatorPage />} path="/volumetric-calculator" />
        <Route element={<WeightCalculatorPage />} path="/weight-calculator" />
        <Route element={<RefundPolicyPage />} path="/refund-policy" />
        <Route element={<PrivacyPolicyPage />} path="/privacy-policy" />
        <Route element={<TermsOfServicePage />} path="/terms-of-service" />
        <Route element={<AuthPage />} path="/auth" />
        <Route
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
          path="/dashboard"
        />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
