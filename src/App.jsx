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
import AdminCustomersPage from "./pages/Admin/AdminCustomersPage.jsx";
import AdminCouponsPage from "./pages/Admin/AdminCouponsPage.jsx";
import AdminCreateCouponPage from "./pages/Admin/AdminCreateCouponPage.jsx";
import AdminDiscountsPage from "./pages/Admin/AdminDiscountsPage.jsx";
import AdminCreateDiscountPage from "./pages/Admin/AdminCreateDiscountPage.jsx";
import AdminReportsPage from "./pages/Admin/AdminReportsPage.jsx";
import AdminReviewsPage from "./pages/Admin/AdminReviewsPage.jsx";
import AdminSettingsPage from "./pages/Admin/AdminSettingsPage.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsAndCondition from "./pages/TermsAndCondition.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import ForgetPassword from "./pages/ForgetPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import ResetLinkExpired from "./pages/ResetLinkExpired.jsx";
import ResetLinkInvalid from "./pages/ResetLinkInvalid.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import AdminRoute from "./routes/AdminRoute.jsx";
import PublicRoute from "./routes/PublicRoute.jsx";
import Setting from "./pages/Setting.jsx";
import CustomerReview from "./pages/CustomerReview.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductOverview from "./pages/ProductOverview.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import MyOrdersPage from "./pages/MyOrdersPage.jsx";

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Auth Layout */} {/* PUBLIC AUTH (only for guests) */}
          <Route element={<PublicRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forget-password" element={<ForgetPassword />} />
              <Route
                path="/reset-password/:token"
                element={<ResetPassword />}
              />
              <Route path="/reset-expired" element={<ResetLinkExpired />} />
              <Route
                path="/invalid-reset-link"
                element={<ResetLinkInvalid />}
              />
            </Route>
          </Route>
          {/* Admin Layout */} {/* ADMIN ONLY */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminCustomersPage />} />
              <Route path="customers" element={<AdminCustomersPage />} />
              <Route path="products" element={<AdminProductPage />} />
              <Route path="add-product" element={<AdminAddProductPage />} />
              <Route
                path="edit-product/:productId"
                element={<AdminEditProductPage />}
              />
              <Route path="orders" element={<AdminOrderPage />} />
              <Route path="promotions/coupons" element={<AdminCouponsPage />} />
              <Route
                path="promotions/coupons/create"
                element={<AdminCreateCouponPage />}
              />
              <Route
                path="promotions/coupons/edit/:id"
                element={<AdminCreateCouponPage />}
              />
              <Route
                path="promotions/discounts"
                element={<AdminDiscountsPage />}
              />
              <Route
                path="promotions/discounts/create"
                element={<AdminCreateDiscountPage />}
              />
              <Route
                path="promotions/discounts/edit/:id"
                element={<AdminCreateDiscountPage />}
              />
              <Route path="reports" element={<AdminReportsPage />} />
              <Route path="reviews" element={<AdminReviewsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route
                path="products/edit/:id"
                element={<AdminEditProductPage />}
              />
            </Route>
          </Route>
          {/* Main Layout */}
          {/* PUBLIC MAIN SITE */}
          <Route element={<RootLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndCondition />}
            />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/settings" element={<Setting />} />
            <Route path="/reviews" element={<CustomerReview />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/overview/:id" element={<ProductOverview />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
          </Route>
          {/* 404 Catch All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
