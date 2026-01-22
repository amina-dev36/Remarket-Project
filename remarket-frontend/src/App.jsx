import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import OTPCode from "./pages/auth/OTPCode";
import Navbar from "./components/layout/Navbar";
import Post from "./pages/MarketPlace/Post";
import OrderedPost from "./pages/MarketPlace/OrderedPost";
import CancelledPost from "./pages/MarketPlace/CancelledPost";
import MainLayout from "./components/layout/MainLayout";
import Profile from "./pages/Profile";
import ProfileLogout from "./pages/ProfileLogout";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Root welcome page */}
        <Route path="/" element={<WelcomePage />} />

        {/* auth pages */}
        <Route path="auth">
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="otp-code" element={<OTPCode />} />
          <Route path="reset-password" element={<ResetPassword />} />
        </Route>

        {/* marketplace pages */}
        <Route path="market-place" element={<MainLayout />}>
          <Route index element={<Post />} />
          <Route path="post" element={<Post />} />
          <Route path="ordered-post" element={<OrderedPost />} />
          <Route path="cancelled-post" element={<CancelledPost />} />

          {/* Profile */}
          {/* <Route path="profile" element={<Profile />} /> */}
          <Route path="logout" element={<ProfileLogout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
