import React, { useState } from "react";
import AppLogo from "../../components/ui/AppLogo";
import Button from "../../components/ui/Button";
import { Icon } from "@iconify/react";
import Loading from "../../components/ui/Loading";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { forgetPassword } from "../../api/userService.js";
import { toast } from "react-toastify";

const Forgotpassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await forgetPassword(email);

      if (result.success) {
        toast.success(result.message);
        navigate("/auth/otp-code", {
          state: { email: email, flowType: "forgot-password" },
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="px-4 py-3">
        <AppLogo />
      </div>

      <div
        className="lg:flex lg:justify-center lg:my-[70px]
                  flex justify-center my-[40px] font-text"
      >
        <div
          className="lg:w-full lg:max-w-sm lg:rounded-xl lg:border-1 lg:border-secondary  lg:p-2
        w-[293px] h-[251px] max-w-sm rounded-xl border-1 border-secondary  p-2"
        >
          <h2 className="text-lg font-semibold text-gray font-text">
            Forgot Password
          </h2>

          <p className="mt-1 text-sm text-gray w-[210px]">
            Enter your email to send one time password
          </p>

          <div className="mt-5 relative mb-8">
            <Icon
              icon="mdi:email"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray text-lg"
            />

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="lg:w-full lg:rounded-md  lg:bg-light lg:py-2 lg:pl-10 lg:pr-3 lg:text-sm lg:text-gray lg:focus:outline-none
                          w-[273px] rounded-md  bg-light py-2 pl-10 pr-3 text-sm text-gray focus:outline-none"
            />
          </div>

          <div className="mb-4">
            <Button type="submit" className="lg:w-full w-[273px]">
              {isLoading ? <Loading /> : "Continue"}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Forgotpassword;
