import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import AuthLayout from "./layout/AuthLayout";
import AdminLayout from "./layout/AdminLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminAddProductPage from "./pages/Admin/AdminAddProductPage.jsx";
import AdminOrderPage from "./pages/Admin/AdminOrderPage.jsx";
import AdminEditProductPage from "./pages/Admin/AdminEditProductPage.jsx";
import AdminProductPage from "./pages/Admin/AdminProductPage.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsAndCondition from "./pages/TermsAndCondition.jsx";
import ScrollToTop from "./pages/ScrollToTop";
import ContactUs from "./pages/ContactUs.jsx";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Auth Layout */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Admin Layout */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProductPage />} />
            <Route path="add-product" element={<AdminAddProductPage />} />
            <Route path="orders" element={<AdminOrderPage />} />
            <Route
              path="products/edit/:id"
              element={<AdminEditProductPage />}
            />
          </Route>

          {/* Main Layout */}
          <Route element={<RootLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndCondition />}
            />
            <Route path="/contact-us" element={<ContactUs />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
