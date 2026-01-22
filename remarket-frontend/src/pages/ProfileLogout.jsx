import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProfileLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear session/token
    localStorage.removeItem("authToken");
    sessionStorage.clear();

    // Redirect to login page
    navigate("/auth/Login", {replace: true }); // replace avoids back button going back to logout
  }, [navigate]);

  return null;
};

export default ProfileLogout;
