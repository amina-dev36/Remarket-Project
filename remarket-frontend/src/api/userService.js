import { assets } from "../assets/assets.js";
import apiClient from "./apiClient.js";

// will call api later after backend is ready
export const getProfileStatus = async () => {
  // Mocking the backend data structure
  const response = {
    name: "Ko Kyaw Soe",
    phone: "+959961234",
    address: "12 Wai Zanyar Road, 4 ward, South Okkalapa",
    link: "https://facebook.com",
    image: assets.user_4,
    perfomance: {
      sold: 200,
      ordered: 544,
      cancelled: 344,
    },
  };
  return response;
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
}
