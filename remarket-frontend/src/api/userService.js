import { assets } from "../assets/assets.js";
import apiClient from "./apiClient.js";

// GET profile statistics
export const getProfileStatus = async () => {
  try {
    const response = await apiClient.get("/profile/v1");

    return response.data.data;
  } catch (error) {
    console.error("Error fetching profile status:", error);
    throw error;
  }
};

// Registering new user
export const registerUser = async (userData) => {
  try {
    const response = await apiClient.post("/auth/v1/register/web", userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyEmail = async (otpData) => {
  try {
    const response = await apiClient.post("/auth/verify-email", otpData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (loginData) => {
  try {
    const response = await apiClient.post("/auth/login", loginData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resendOTP = async (email) => {
  const response = await apiClient.post("/auth/resend-otp", email);
  return response.data;
};

export const forgetPassword = async (email) => {
  const response = await apiClient.post("/auth/forget-password", { email });
  return response.data;
};

export const verifyForgetPassword = async (data) => {
  const response = await apiClient.post("/auth/verify-forget-password", data);
  return response.data;
};

export const resetPassword = async (data) => {
  const response = await apiClient.post("/auth/reset-password", data);
  return response.data;
};

export const updateProfile = async (userData, token) => {
  const formData = new FormData();

  if (userData.name) formData.append("name", userData.name);
  if (userData.email) formData.append("email", userData.email);

  const phoneArray = [userData.phone1, userData.phone2].filter((num) =>
    num?.trim(),
  );
  if (userData.phone_number)
    formData.append("phone_number", JSON.stringify(phoneArray));

  if (userData.selectedFile) {
    formData.append("seller_image", userData.selectedFile);
  }

  // for trusted seller verification
  if (userData.address) formData.append("address", userData.address);
  if (userData.social_link)
    formData.append("social_link", userData.social_link);

  const response = await apiClient.patch("/profile/v1", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// GOOGLE auth
export const googleAuth = async (data) => {
  const response = await apiClient.post("/auth/google", data);
  return response.data;
};
