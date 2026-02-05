import React, { useEffect, useState } from "react";
import AppLogo from "../../components/ui/AppLogo";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  resendOTP,
  verifyEmail,
  verifyForgetPassword,
} from "../../api/userService";
import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";
import Loading from "../../components/ui/Loading";

const OTPCode = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const flowType = location.state?.flowType;

  const email = location.state?.email || "";
  const initialExpiry = location.state?.expiry || 600;

  const { user, loading } = useAuth();

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timer, setTimer] = useState(initialExpiry);
  const [isLoading, setIsLoading] = useState(false);

  // useEffect for countdown logic
  useEffect(() => {
    if (email && timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer, email]);

  if (loading) return <Loading />;

  if (user && flowType !== "forgot-password") {
    return <Navigate to="/market-place/post" replace />;
  }
  if (!email) {
    toast.error("Unauthorized access. Please start the process again.");
    <Navigate to="/auth/register/web" replace />;
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // function for handling input change
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  // Api call function for verify OTP
  const handleConfirm = async () => {
    const otpCode = otp.join("").trim();
    console.log("SENDING OTP TO BACKEND:", {email, otpCode});
    if (otpCode.length < 6) {
      toast.warn("Please enter the full 6-digit code.");
      return;
    }

    setIsLoading(true);
    try {
      let response;

      if (flowType === "forgot-password") {
        response = await verifyForgetPassword({ email, otp: otpCode });
      } else {
        response = await verifyEmail({ email, otp: otpCode });
      }
      if (response.success) {
        toast.success(response.message);

        const target =
          flowType === "forgot-password"
            ? "/auth/reset-password"
            : "/auth/login";
        navigate(target, { state: { email: location.state.email } });
      }
    } catch (error) {
      const errorMessage = 
        error.response?.data?.error?.details || 
        error.response?.data?.message || 
        "Verification failed";

    toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Api call for resending OTP
  const handleResendOtp = async () => {
    if (timer > 0) return;
    try {
      const response = await resendOTP(email);
      if (response.success) {
        toast.success("A new code has been sent!");
        setTimer(initialExpiry);
        setOtp(new Array(6).fill(""));
      }
    } catch (error) {
      toast.error("Failed to resend code.");
    }
  };

  return (
    <div>
      <div className="px-4 py-3">
        <AppLogo />
      </div>

      <div className="flex justify-center font-text my-[70px] ">
        <div
          className="lg:w-[370px] lg:h-[318px]  lg:rounded-xl lg:border-1 lg:border-secondary  lg:p-2
        w-[283px] h-[300px] rounded-xl border-1 border-secondary  p-2"
        >
          <h2
            className="lg:text-lg lg:font-semibold lg:text-gray lg:ml-[5px]
            text-lg font-semibold text-gray font-text"
          >
            Verification Code
          </h2>

          <p
            className="lg:mt-[15px] lg:text-xs lg:text-gray lg:w-[250px]
          mt-[15px] ml-[5px] text-xs text-gray w-[250px] "
          >
            We have sent the verifiaction code to your email address
          </p>

          {/* input number  */}
          <div
            className="lg:flex lg:justify-center lg:gap-5 lg:mt-[35px] lg:ml-[60px]
                          flex justify-center gap-2 w-[230px] mt-[35px] ml-[16px]"
          >
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={data}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onChange={(e) => handleChange(e.target, index)}
                onFocus={(e) => e.target.select()}
                className="lg:w-[40px] lg:h-[40px] lg:text-center lg:text-[20px] lg:text-gray lg:border-[0.1rem] lg:border-[#8B4513] lg:rounded-lg  lg:focus:outline-none lg:focus:ring-1 lg:focus:ring-[#8B4513] transition-all
                          w-[37px] h-[37px]  text-center text-[20px] text-gray border-[0.1rem] border-[#8B4513] rounded-lg  focus:outline-none focus:ring-1 focus:ring-[#8B4513] transition-all"
              />
            ))}
          </div>

          {/* Confirm Button */}
          <div
            className="lg:mt-[50px] lg:ml-[3px]
                        mt-[45px] ml-[0.2px] "
          >
            <button
              onClick={handleConfirm}
              className="  lg:w-[350px] lg:h-[40px] lg:rounded-[12px] lg:bg-secondary lg:text-primary lg:mt-4 lg:flex lg:items-center lg:justify-center lg:font-medium lg:transition-all lg:active:scale-95 lg:shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] lg:hover:bg-primary lg:hover:text-secondary lg:hover:border-[#8A6742] lg:hover:border-[0.1rem]
              w-[267px] h-[40px] rounded-[12px] bg-secondary text-primary mt-4 flex items-center justify-center font-medium transition-all active:scale-95 shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] hover:bg-primary hover:text-secondary hover:border-[#8A6742] hover:border-[0.1rem]"
            >
              {isLoading ? "Verifying..." : "Confirm"}
            </button>
          </div>

          <div
            className="lg:text-xs lg:text-gray 
                       text-xs text-gray w-full mt-6 px-1 lg:px-2 flex items-center justify-between"
          >
            <div>
              <p>
                {timer > 0
                  ? `Code expires in: ${formatTime(timer)}`
                  : "Code expired"}
              </p>
            </div>
            <span
              onClick={handleResendOtp}
              className={`transition-colors ${
                timer > 0
                  ? "text-gray cursor-not-allowed"
                  : "text-gray cursor-pointer hover:underline"
              }`}
            >
              Resend OTP
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPCode;
