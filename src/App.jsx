import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { useSelector } from "react-redux";
import { useLanguage } from "./hooks/useLanguage";
import "./styles/index.css";

const Home = lazy(() => import("./components/Home").then(m => ({ default: m.Home })));
const UsagePolicy = lazy(() => import("./components/UsagePolicy").then(m => ({ default: m.UsagePolicy })));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy").then(m => ({ default: m.PrivacyPolicy })));
const TermsConditions = lazy(() => import("./components/TermsConditions").then(m => ({ default: m.TermsConditions })));
const Login = lazy(() => import("./components/Login").then(m => ({ default: m.Login })));
const ForgetPassword = lazy(() => import("./components/ForgetPassword").then(m => ({ default: m.ForgetPassword })));
const Otp = lazy(() => import("./components/Otp").then(m => ({ default: m.Otp })));
const ResetPassword = lazy(() => import("./components/ResetPassword").then(m => ({ default: m.ResetPassword })));
const Register = lazy(() => import("./components/Register").then(m => ({ default: m.Register })));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const GuestRoute = ({ children }) => {
  const { user } = useSelector((state) => state.user);
  return user ? <Navigate to="/" replace /> : children;
};

export const App = () => {
  useLanguage();

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usage-policy" element={<UsagePolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
          <Route path="/forget-password" element={<GuestRoute><ForgetPassword /></GuestRoute>} />
          <Route path="/otp" element={<GuestRoute><Otp /></GuestRoute>} />
          <Route path="/reset-password" element={<GuestRoute><ResetPassword /></GuestRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
};
