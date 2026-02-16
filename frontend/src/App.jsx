import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./LandingPage";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import HomePage from "./HomePage";
import CartPage from "./CartPage";
import CheckOutPage from "./CheckOutPage";
import ShippingPage from "./ShippingPage";
import OrderHistoryPage from "./OrderHistoryPage";
import SuccessPage from "./SuccessPage";
import PaymentPage from "./PaymentPage";
import AdminDashboard from "./AdminDashboard";
import AdminLoginPage from "./AdminLoginPage";



function App() {
  const location = useLocation();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // Hide Navbar & Footer on auth pages
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />

        {/* USER PROTECTED ROUTES */}
        <Route
          path="/home"
          element={userInfo ? <HomePage /> : <Navigate to="/login" />}
        />

        <Route
          path="/cart"
          element={userInfo ? <CartPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/checkout"
          element={userInfo ? <CheckOutPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/shipping"
          element={userInfo ? <ShippingPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/orders"
          element={userInfo ? <OrderHistoryPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/payment"
          element={userInfo ? <PaymentPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/success"
          element={userInfo ? <SuccessPage /> : <Navigate to="/login" />}
        />

        {/* ADMIN PROTECTED ROUTE */}
        <Route
          path="/admin"
          element={
            userInfo && userInfo.isAdmin ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
  path="/admin"
  element={
    userInfo && userInfo.isAdmin ? (
      <AdminDashboard />
    ) : (
      <Navigate to="/admin-login" />
    )
  }
/>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

export default App;