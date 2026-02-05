import React from "react";
import AppLogo from "../../components/ui/AppLogo";
import { assets } from "../../assets/assets";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { googleAuth, registerUser } from "../../api/userService.js";
import { toast } from "react-toastify";
import Loading from "../../components/ui/Loading.jsx";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const [showPassword, setShowpassword] = useState(false);
  const [showconfirmedPassword, setshowconfirmedPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone_number: "",
    password: "",
    confirm_password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      toast.error("Passwords do not match!");
      return;
    }

    setIsLoading(true);
    try {
      const result = await registerUser(formData);
      if (result.success) {
        navigate("/auth/otp-code", {
          state: {
            email: result.data.email,
            flowType: "registration",
            expiry: result.data.expires_in_seconds,
          },
        });
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Registration failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    scope: "openid profile email",
    onSuccess: async (tokenResponse) => {
      try {
        const result = await googleAuth({
          idToken: tokenResponse.id_token,
          accountType: "Seller",
        });

        const token = result.data.accessToken;
        login(result.data.user, token);

        toast.success("Welcome!");
        navigate("/market-place/post");
      } catch (error) {
        toast.error("Google signup failed");
      }
    },
    onError: () => toast.error("Google login failed"),
  });

  return (
    <div>
      {/* logo */}
      <div className="px-4 py-3">
        <AppLogo />
      </div>

      {/* form  */}
      <form
        onSubmit={handleSubmit}
        style={{ fontFamily: "Roboto-serif" }}
        className="lg:flex lg:w-[758px] lg:h-[577px] lg:justify-self-center lg:mt-[8px] lg:ml-[50px] lg:border-secondary lg:rounded-xl lg:border-[0.1rem] lg:p-[1rem] lg:ml-[5rem] 
                    md:flex md:w-[732px] md:h-[512px] md:justify-self-center md:mt-[8px] md:ml-[20px] md:border-secondary md:rounded-xl md:border-[0.1rem] md:p-[1rem] md:ml-[5rem] 
                    flex w-[390px] h-[500px] justify-self-center mt-[8px] ml-[20px] border-secondary rounded-xl border-[0.1rem] p-[1rem] ml-[5rem] "
      >
        {/* inputText */}
        <div className="ml-[10px]">
          <h1
            className=" lg:text-gray lg:text-[20px]  lg:mt-[25px]
                         md:text-gray md:text-[19px] md:mt-[15px] 
                         text-gray text-[16px]  lg:mt-[15px] "
            style={{ fontFamily: "Roboto" }}
          >
            Create account
          </h1>
          {/* username */}
          <div
            className="lg:relative lg:mt-[10px] 
                          md:relative md:mt-[10px]
                          relative mt-[10px]"
          >
            <Icon
              icon="material-symbols:person"
              color="gray"
              className="lg:absolute lg:top-7 lg:left-2.5 lg:w-[18px] lg:h-[18px] 
                          md:absolute md:top-5.5 md:left-2.5 md:w-[15px] md:h-[18px] 
                          absolute top-4.5 left-2.5 w-[15px] h-[18px] "
            />
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="lg:border-solid  lg:border-light lg:text-[14px] lg:rounded-xl lg:w-[350px] lg:h-[40px] lg:border-[0.1rem] lg:bg-light  lg:text-gray lg:mt-[1rem]  lg:pl-[2.5rem] lg:focus:outline-none lg:focus:ring-1 lg:focus:ring-secondary
                          md:border-solid  md:border-light md:rounded-xl md:w-[329px] md:h-[40px] md:border-[0.1rem] md:bg-light  md:text-gray md:mt-[10px] md:text-xs  md:pl-[2rem] md:focus:outline-none md:focus:ring-1 md:focus:ring-secondary
                          border-solid  border-light rounded-xl w-[329px] h-[40px] border-[0.1rem] bg-light  text-gray mt-[0.5rem]  text-xs pl-[2rem] focus:outline-none focus:ring-1 focus:ring-secondary"
              type="text"
              placeholder="User name "
              required
            />
            <br />
          </div>
          {/*Email */}
          <div
            className="lg:relative lg:mt-[5px]
                          md:relative md:mt-[5px] 
                           relative mt-[10px]"
          >
            <Icon
              icon="ic:baseline-email"
              color="gray"
              className="lg:absolute lg:top-7 lg:left-2.5 lg:w-[18px] lg:h-[18px]
                          md:absolute md:top-6.5 md:left-2.5 md:w-[15px] md:h-[18px]
                           absolute top-4.5 left-2.5 w-[15px] h-[18px]"
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="lg:border-solid  lg:border-light lg:rounded-xl lg:text-[14px] lg:w-[350px] lg:h-[40px] lg:border-[0.1rem] lg:bg-light  lg:text-gray lg:mt-[1rem]  lg:pl-[2.5rem] focus:outline-none lg:focus:ring-1 lg:focus:ring-secondary
                          md:border-solid  md:border-light md:rounded-xl md:w-[329px] md:h-[40px]  md:text-xs md:border-[0.1rem] md:bg-light  md:text-gray md:mt-[0.5rem]  md:pl-[2.3rem] md:focus:outline-none md:focus:ring-1 md:focus:ring-secondary
                           border-solid  border-light rounded-xl w-[329px] h-[40px] border-[0.1rem] bg-light  text-gray mt-[0.5rem]  text-xs pl-[2rem] focus:outline-none focus:ring-1 focus:ring-secondary"
              type="email"
              placeholder="Email"
              required
            />
            <br />
          </div>
          {/*Phone Number */}
          <div
            className="lg:relative lg:mt-[5px]
                          md:relative md:mt-[5px] 
                           relative mt-[10px]"
          >
            <Icon
              icon="ic:baseline-phone"
              color="gray"
              className="lg:absolute lg:top-7 lg:left-2.5 lg:w-[18px] lg:h-[18px]
                          md:absolute md:top-6.5 md:left-2.5 md:w-[15px] md:h-[18px]
                           absolute top-4.5 left-2.5 w-[15px] h-[18px]"
            />
            <input
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              className="lg:border-solid  lg:border-light lg:text-[14px] lg:rounded-xl lg:w-[350px] lg:h-[40px] lg:border-[0.1rem] lg:bg-light  lg:text-gray lg:mt-[1rem]  lg:pl-[2.5rem] focus:outline-none lg:focus:ring-1 lg:focus:ring-secondary
                          md:border-solid  md:border-light md:rounded-xl md:w-[329px] md:h-[40px]  md:text-xs md:border-[0.1rem] md:bg-light  md:text-gray md:mt-[0.5rem]  md:pl-[2.3rem] md:focus:outline-none md:focus:ring-1 md:focus:ring-secondary
                            border-solid  border-light rounded-xl w-[329px] h-[40px] border-[0.1rem] bg-light  text-gray mt-[0.5rem]  text-xs pl-[2rem] focus:outline-none focus:ring-1 focus:ring-secondary"
              type="text"
              placeholder="Phone Number"
              required
            />
            <br />
          </div>
          {/* password */}
          <div
            className="lg:relative lg:mt-[5px]
                          md:relative md:mt-[5px] 
                           relative mt-[10px]"
          >
            <Icon
              icon="material-symbols:lock"
              color="gray"
              className="lg:absolute lg:top-5 lg:left-2.5 lg:w-[18px] lg:h-[18px]
                          md:absolute md:top-5 md:left-2.5 md:w-[15px] md:h-[18px]
                          absolute top-4.5 left-2.5 w-[15px] h-[18px]"
            />
            {showPassword ? (
              <Icon
                icon="mdi:eye"
                color="gray"
                className="lg:absolute lg:top-6 lg:right-3 lg:w-[18px] lg:h-[18px]
                            md:absolute md:top-5 md:right-9 md:w-[15px] md:h-[18px]
                             absolute top-5 right-5 w-[15px] h-[18px]"
                onClick={(e) => {
                  setShowpassword(false);
                }}
              />
            ) : (
              <Icon
                icon="el:eye-close"
                color="gray"
                width="24"
                height="24"
                className="lg:absolute lg:top-6 lg:right-3 lg:w-[18px] lg:h-[18px]
                            md:absolute md:top-5 md:right-9 md:w-[15px] md:h-[18px]
                             absolute top-5 right-5 w-[15px] h-[18px]"
                onClick={(e) => {
                  setShowpassword(true);
                }}
              />
            )}
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="lg:border-solid  lg:border-light lg:rounded-xl lg:w-[350px] lg:text-[14px] lg:h-[40px] lg:border-[0.1rem] lg:bg-light  lg:text-gray lg:mt-[1rem]  lg:pl-[2.5rem] focus:outline-none lg:focus:ring-1 lg:focus:ring-secondary
                          md:border-solid  md:border-light md:rounded-xl md:w-[329px] md:h-[40px]  md:text-xs md:border-[0.1rem] md:bg-light  md:text-gray md:mt-[0.5rem]  md:pl-[2.3rem] md:focus:outline-none md:focus:ring-1 md:focus:ring-secondary
                          border-solid  border-light rounded-xl w-[329px] h-[40px] border-[0.1rem] bg-light  text-gray mt-[0.5rem]  text-xs pl-[2rem] focus:outline-none focus:ring-1 focus:ring-secondary"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
          </div>
          {/* Confirm password */}
          <div
            className="lg:relative lg:mt-[5px]
                          md:relative md:mt-[5px] 
                           relative mt-[10px]"
          >
            <Icon
              icon="material-symbols:lock"
              color="gray"
              className="lg:absolute lg:top-5 lg:left-2.5 lg:w-[18px] lg:h-[18px]
                          md:absolute md:top-4.5 md:left-2.5 md:w-[15px] md:h-[18px]
                          absolute top-4.5 left-2.5 w-[15px] h-[18px]"
            />
            {showconfirmedPassword ? (
              <Icon
                icon="mdi:eye"
                color="gray"
                className="lg:absolute lg:top-6 lg:right-3 lg:w-[18px] lg:h-[18px]
                            md:absolute md:top-5 md:right-9 md:w-[15px] md:h-[18px]
                             absolute top-5 right-5 w-[15px] h-[18px]"
                onClick={(e) => {
                  setshowconfirmedPassword(false);
                }}
              />
            ) : (
              <Icon
                icon="el:eye-close"
                color="gray"
                width="24"
                height="24"
                className="lg:absolute lg:top-6 lg:right-3 lg:w-[18px] lg:h-[18px]
                            md:absolute md:top-5 md:right-9 md:w-[15px] md:h-[18px]
                             absolute top-5 right-5 w-[15px] h-[18px]"
                onClick={(e) => {
                  setshowconfirmedPassword(true);
                }}
              />
            )}

            <input
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
              className="lg:border-solid lg:text-[14px]  lg:border-light lg:rounded-xl lg:w-[350px] lg:h-[40px] lg:border-[0.1rem] lg:bg-light  lg:text-gray lg:mt-[0.5rem]  lg:pl-[2.5rem] focus:outline-none lg:focus:ring-1 lg:focus:ring-secondary
                          md:border-solid  md:border-light md:rounded-xl md:w-[329px] md:h-[40px]  md:text-xs md:border-[0.1rem] md:bg-light  md:text-gray md:mt-[0.5rem]  md:pl-[2.3rem] md:focus:outline-none md:focus:ring-1 md:focus:ring-secondary
                          border-solid  border-light rounded-xl w-[329px] h-[40px] border-[0.1rem] bg-light  text-gray mt-[0.5rem]  text-xs pl-[2rem] focus:outline-none focus:ring-1 focus:ring-secondary"
              type={showconfirmedPassword ? "text" : "password"}
              placeholder=" Confirm Password"
              required
            />
          </div>
          {/* Create Button */}
          <div className="lg:mt-[8px] mt-[5px]">
            <button
              type="submit"
              disabled={isLoading}
              className="  lg:w-[350px] lg:h-[40px] lg:rounded-[12px] lg:text-[14px] lg:bg-secondary lg:text-primary lg:mt-4 lg:flex lg:items-center lg:justify-center lg:font-medium lg:transition-all lg:active:scale-95 lg:shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] lg:hover:bg-primary lg:hover:text-secondary lg:hover:border-secondary lg:hover:border-[0.1rem]
                            md:w-[329px] md:h-[40px] md:rounded-[12px] md:text-xs md:bg-secondary md:text-primary md:mt-4 md:flex md:items-center md:justify-center md:font-medium md:transition-all md:active:scale-95 md:shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] md:hover:bg-primary md:hover:text-secondary md:hover:border-secondary md:hover:border-[0.1rem]
                            w-[329px] h-[40px] rounded-[12px] text-xs bg-secondary text-primary mt-4 flex items-center justify-center font-medium transition-all active:scale-95 shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] hover:bg-primary hover:text-secondary hover:border-secondary hover:border-[0.1rem]"
            >
              {isLoading ? <Loading /> : "Create"}
            </button>
          </div>
          {/* or */}
          <div
            className="lg:relative lg:flex lg:py-4 lg:items-center lg:text-[14px] lg:w-[345px] lg:h-[18px]  lg:text-secondary lg:mt-[8px]
                          md:relative md:flex md:py-4 md:items-center md:w-[329px] md:h-[18px] md:text-xs md:text-secondary md:mt-[5px]
                          relative flex py-4 items-center w-[329px] h-[18px] text-xs text-secondary mt-[5px]"
          >
            <div className="flex-grow border-t"></div>
            <span className="flex-shrink mx-4 font-serif  ">or</span>
            <div className="flex-grow border-t  "></div>
          </div>

          {/* google Button */}
          <div className="lg:mt-[8px] mt-[4px]">
            <button
              onClick={() => googleLogin()}
              className="lg:w-[350px] lg:h-[40px] lg:rounded-xl lg:text-[14px] lg:flex lg:items-center lg:justify-center lg:gap-2 lg:py-2.5 lg:px-4 lg:border lg:border-secondary lg:rounded-full lg:text-secondary  lg:shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] lg:hover:bg-primary lg:transition-colors lg:duration-200
                         md:w-[329px] md:h-[40px] md:rounded-xl md:text-xs md:flex md:items-center md:justify-center md:gap-2 md:py-2.5 md:px-4 md:border md:border-[#8B4513] md:rounded-full md:text-secondary  md:shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] md:hover:bg-primary md:transition-colors md:duration-200
                         w-[329px] h-[40px] rounded-xl text-xs flex items-center justify-center gap-2 py-2.5 px-4 border border-[#8B4513] rounded-full text-secondary  shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] hover:bg-primary transition-colors duration-200"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="lg:text-sm md:text-xs">
                Continue with Google
              </span>
            </button>
          </div>

          {/* already have an account */}
          <p
            className="lg:text-gray lg:text-[14px] lg:mt-[21px] lg:ml-[0.4rem]
                        md:text-gray md:text-xs md:mt-[13px] md:ml-[0.6rem]
                        text-gray text-xs mt-[10px] ml-[0.8rem]"
          >
            Already have an account? <Link to="/auth/login">Login</Link>{" "}
          </p>
        </div>

        {/* Register_img */}
        <div
          className="lg:p-15px  lg:ml-[1.3rem] lg:mt-[21px]
                     md:p-15px  md:ml-[1.3rem] md:mt-[0.5px]"
        >
          <img
            src={assets.register}
            alt="Register"
            className="lg:w-[345px] lg:h-[525px] lg:rounded-[12px]  lg:opacity-100
                       hidden md:block md:w-[350px] md:h-[485px] md:rounded-[12px]  md:opacity-100
                      "
          />
        </div>
      </form>
    </div>
  );
};

export default Register;
