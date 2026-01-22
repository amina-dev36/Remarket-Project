import React, { useState, useEffect } from "react";
import AppLogo from "../../components/ui/AppLogo";
import Button from "../../components/ui/Button";
import { Icon } from "@iconify/react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { resetPassword } from "../../api/userService.js";
import Loading from "../../components/ui/Loading";

const Resetpassword = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowpassword] = useState(false);
  const [showconfirmedPassword, setshowconfirmedPassword] = useState(false);

  useEffect(() => {
    if (!email) {
      toast.error("Session expired. Please start again.");
      navigate("/auth/forget-password");
    }
  }, [email, navigate]);

  const handleReset = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return toast.error("Password do not match!");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters.");
    }

    setIsLoading(true);
    try {
      const result = await resetPassword({
        email,
        new_password: password,
      });

      if (result.success) {
        toast.success(result.message);
        navigate("/auth/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Reset failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="px-4 py-3">
        <AppLogo />
      </div>

      <form onSubmit={handleReset}>
        <div
          className="lg:flex lg:justify-center lg:my-[70px] 
                  flex justify-center my-[40px] font-text"
        >
          <div
            className="lg:w-[370px] lg:h-[310px] lg:max-w-sm lg:rounded-xl lg:border-1 lg:border-secondary  lg:p-2
        w-[293px] h-[300px] max-w-sm rounded-xl border-1 border-secondary  p-2"
          >
            <h2 className="text-lg font-semibold text-gray font-text">
              Reset Your Password
            </h2>

            <p className="mt-1 text-sm text-gray w-[210px]">
              Enter a new password below to change your password
            </p>

            <div className="mt-5 relative mb-8">
              <Icon
                icon="material-symbols:lock"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray text-lg"
              />
              {showPassword ? (
                <Icon
                  icon="mdi:eye"
                  color="gray"
                  className="lg:absolute lg:top-2 lg:right-3 lg:w-[18px] lg:h-[18px]
                                        md:absolute md:top-2 md:right-6 md:w-[15px] md:h-[18px]
                                         absolute top-2.5 right-5 w-[15px] h-[18px]"
                  onClick={(e) => {
                    setShowpassword(false);
                  }}
                />
              ) : (
                <Icon
                  icon="el:eye-close"
                  color="gray"
                  className="lg:absolute lg:top-2 lg:right-3 lg:w-[18px] lg:h-[18px]
                                        md:absolute md:top-2 md:right-6 md:w-[15px] md:h-[18px]
                                         absolute top-2.5 right-5 w-[15px] h-[18px]"
                  onClick={(e) => {
                    setShowpassword(true);
                  }}
                />
              )}

              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password"
                className="lg:w-[350px] lg:rounded-md  lg:bg-light lg:py-2 lg:pl-10 lg:pr-3 lg:text-sm lg:text-gray lg:focus:outline-none
                          w-[273px] rounded-md  bg-light py-2 pl-10 pr-3 text-sm text-gray focus:outline-none"
              />
            </div>

            {/* re-new password */}
            <div className="mt-5 relative mb-8">
              <Icon
                icon="material-symbols:lock"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray text-lg"
              />
              {showconfirmedPassword ? (
                <Icon
                  icon="mdi:eye"
                  color="gray"
                  className="lg:absolute lg:top-2 lg:right-3 lg:w-[18px] lg:h-[18px]
                                        md:absolute md:top-2 md:right-6 md:w-[15px] md:h-[18px]
                                         absolute top-2.5 right-5 w-[15px] h-[18px]"
                  onClick={(e) => {
                    setshowconfirmedPassword(false);
                  }}
                />
              ) : (
                <Icon
                  icon="el:eye-close"
                  color="gray"
                  className="lg:absolute lg:top-2 lg:right-3 lg:w-[18px] lg:h-[18px]
                                        md:absolute md:top-2 md:right-6 md:w-[15px] md:h-[18px]
                                         absolute top-2.5 right-5 w-[15px] h-[18px]"
                  onClick={(e) => {
                    setshowconfirmedPassword(true);
                  }}
                />
              )}

              <input
                type={showconfirmedPassword ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="lg:w-[350px] lg:rounded-md  lg:bg-light lg:py-2 lg:pl-10 lg:pr-3 lg:text-sm lg:text-gray lg:focus:outline-none
                          w-[273px] rounded-md  bg-light py-2 pl-10 pr-3 text-sm text-gray focus:outline-none"
              />
            </div>

            <div className="mb-4">
              <Button
                type="submit"
                className="lg:w-[350px] text-[13px] w-[273px]"
              >
                {isLoading ? <Loading /> : "Reset password"}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Resetpassword;
