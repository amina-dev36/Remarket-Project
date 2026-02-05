import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLogo from "../../components/ui/AppLogo";
import { assets } from "../../assets/assets";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import { loginUser, googleAuth } from "../../api/userService.js";
import { toast } from "react-toastify";
import Loading from "../../components/ui/Loading.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useGoogleLogin } from "@react-oauth/google";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await loginUser(formData);

      console.log(result);

      if (result.success) {
        const token = result.data.accessToken;
        const user = result.data;
        login(user, token);
        toast.success("Welcome!");
        navigate("/market-place/post");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.error?.details || "Login failed";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    flow: "implicit", // IMPORTANT
    scope: "openid profile email",
    onSuccess: async (tokenResponse) => {
      try {
        const result = await googleAuth({
          idToken: tokenResponse.id_token,
          accountType: "Seller", // or Buyer
        });

        const token = result.data.accessToken;
        const user = result.data.user;

        login(user, token);
        toast.success("Welcome!");
        navigate("/market-place/post");
      } catch (error) {
        toast.error("Google login failed");
      }
    },
    onError: () => {
      toast.error("Google login failed");
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  return (
    <div>
      {/* logo */}
      <div className="lg:px-4 lg:py-3">
        <AppLogo />
      </div>

      {/* form */}
      <form
        onSubmit={handleSubmit}
        style={{ fontFamily: "Roboto-serif" }}
        className="lg:flex lg:w-[758px] lg:h-[382px] lg:justify-self-center lg:mt-[28px] lg:ml-[50px] border-secondary lg:rounded-xl lg:border-[0.1rem] lg:p-[1rem] lg:text-2xl
                    md:flex md:w-[732px] md:h-[452px] md:justify-self-center  md:rounded-xl md:border-[0.1rem] md:mt-[28px] md:ml-[10px] 
                    flex w-[390px] h-[395px] justify-center border-secondary rounded-xl border-[0.1rem] p-[1rem] mt-[25px]  ml-[50px]"
      >
        {/* inputText */}
        <div
          className="lg:ml-[10px]  lg:mt-[0.3rem]
                          "
        >
          <h1
            className=" text-gray lg:text-[20px] lg:justify-center
                         md:ml-[20px] md:mt-[10px] 
                         text-[19px]"
            style={{ fontFamily: "Roboto" }}
          >
            Login your account
          </h1>

          {/* username */}
          <div
            className="lg:relative lg:mt-[3px]
                       relative mt-[12px]"
          >
            <Icon
              icon="material-symbols:person"
              color="gray"
              className="lg:absolute lg:top-6 lg:left-7 lg:w-[18px] lg:h-[18px]
                          md:absolute md:top-5 md:left-6 md:text-[12px]
                          absolute top-4 left-3 w-[18px] h-[18px]"
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border-solid border-light lg:rounded-xl lg:w-[350px] lg:h-[40px] lg:text-[14px] lg:border-[0.1rem] bg-light text-gray lg:mt-[1rem] lg:pl-[2.5rem] lg:focus:outline-none lg:focus:ring-1 lg:focus:ring-secondary
                          md:w-[350px] md:h-[40px] md:ml-[20px] md:mt-[10px] md:text-[10px]  md:focus:outline-none md:focus:ring-1 md:focus:ring-secondary
                          w-[350px] h-[40px] rounded-lg ml-[3px] mt-[5px] pl-[35px] text-[9px] "
              type="text"
              placeholder="User name or Email"
              required
            />
            <br />
          </div>

          {/* password */}
          <div
            className="lg:relative lg:mt-[3px]
                            relative mt-[10px] "
          >
            <Icon
              icon="material-symbols:lock"
              color="gray"
              className="lg:absolute lg:top-6.5 lg:left-7.5 lg:w-[18px] lg:h-[18px]
                          md:absolute md:top-5 md:left-7.5 md:text-[12px]
                          absolute top-5.5 left-3"
            />
            {showPassword ? (
              <Icon
                icon="mdi:eye"
                color="gray"
                className="lg:absolute lg:top-7 lg:right-3 lg:w-[18px] lg:h-[18px]
                           md:absolute md:top-5.5 md:right-6 md:text-[12px]
                            absolute top-5 right-10 w-[18px] h-[18px]
                            "
                onClick={(e) => {
                  setShowPassword(false);
                }}
              />
            ) : (
              <Icon
                icon="el:eye-close"
                color="gray"
                width="24"
                height="24"
                className="lg:absolute lg:top-7 lg:right-3 lg:w-[18px] lg:h-[18px]
                            md:absolute md:top-5.5 md:right-6 md:text-[12px]
                            absolute top-5 right-6 w-[18px] h-[18px]"
                onClick={(e) => {
                  setShowPassword(true);
                }}
              />
            )}
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="border-solid border-light bg-light lg:rounded-xl lg:text-[14px] lg:w-[350px] lg:h-[40px] border-[0.1rem] text-gray lg:mt-[1rem] lg:pl-[2.5rem] focus:outline-none focus:ring-1 focus:ring-secondary
                        md:w-[350px] md:h-[40px]  md:ml-[20px] md:mt-[10px] md:text-[12px]
                          w-[350px] h-[40px] rounded-lg ml-[3px] mt-[10px] pl-[35px] text-[9px] "
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
          </div>

          {/* forgotpassword */}
          <div
            className=" lg:mt-[10px] lg:ml-[17rem]
                        md:ml-[17rem] md:mt-[10px]
                            mt-[16px] ml-[16rem]"
          >
            <p
              className=" md:text-xs
             text-[#2F2F2F] text-xs cursor-pointer hover:underline"
              onClick={() => navigate("/auth/forgot-password")}
            >
              Forgot Password?{" "}
            </p>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="lg:w-[350px] lg:h-[40px] lg:rounded-[12px] lg:text-[14px] lg:bg-secondary lg:text-primary lg:mt-3 lg:flex lg:items-center lg:justify-center lg:font-medium lg:transition-all active:scale-95 shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] lg:hover:bg-primary lg:hover:text-secondary lg:hover:border-secondary lg:hover:border-[0.1rem]
                        md:w-[350px] md:h-[40px]  md:ml-[20px] md:mt-[10px] md:text-xs md:bg-secondary md:text-primary
                         w-[350px] h-[40px] text-xs rounded-lg ml-[3px] mt-[10px] pl-[10px] items-center bg-secondary text-primaryjustify-center font-medium transition-all active:scale-95 shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] hover:bg-primary hover:text-secondary hover:border-secondary hover:border-[0.1rem] "
          >
            {" "}
            {isLoading ? <Loading /> : "Login"}
          </button>

          {/* or */}
          <div
            className="lg:relative lg:flex lg:py-4 lg:items-center lg:w-[345px] lg:h-[18px] lg:text-secondary mt-[3px] lg:text-[14px]
                          md:relative md:w-[350px] md:h-[40px]  md:ml-[20px] md:mt-[10px] md:text-xs md:text-secondary
                          relative flex py-4 items-center w-[350px] h-[18px] mt-[10px] text-secondary text-xs"
          >
            <div className="flex-grow border-t "></div>
            <span className="flex-shrink mx-4 font-serif ">or</span>
            <div className="flex-grow border-t "></div>
          </div>

          {/* google Button */}
          <button
            type="button"
            onClick={() => googleLogin()}
            className="lg:w-[350px] lg:h-[40px] lg:rounded-xl lg:flex lg:items-center lg:justify-center lg:gap-2 lg:py-2.5 lg:px-4 lg:border lg:border-secondary lg:text-secondary lg:shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] lg:hover:bg-primary lg:transition-colors lg:duration-200
             md:w-[350px] md:h-[40px] md:rounded-[12px] md:flex md:ml-[20px] md:mt-[10px] md:text-xs md:hover:bg-primary md:transition-colors md:duration-200
             w-[350px] h-[40px] rounded-xl mt-[5px] flex items-center justify-center gap-1 py-1.5 border border-secondary text-secondary shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)] hover:bg-primary transition-colors duration-200"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="lg:w-5 lg:h-5 w-3 h-3"
            />
            <span className="lg:text-sm md:text-xs text-xs">
              Continue with Google
            </span>
          </button>

          <p
            className="text-gray lg:text-xs lg:mt-[0.7rem] lg:ml-[1.4rem]
                          md:text-xs md:mt-[29px] md:ml-[30px]
                        mt-[1.5rem] ml-[0.8rem] text-xs"
          >
            Don't have a account? <Link to="/auth/register">Register</Link>{" "}
          </p>
        </div>

        {/* Login_img */}
        <div
          className="lg:p-15px lg:ml-[3rem] lg:mt-[0.5rem] 
                        md:ml-[3rem] md:mt-[0.1rem]"
        >
          <img
            src={assets.login}
            alt="Login"
            className="lg:w-[345px] lg:h-[345px] lg:rounded-[12px] lg:opacity-100
                       md:w-[311px] md:h-[422px] md:rounded-[12px] md:opacity-100
                        hidden md:block
                        "
          />
        </div>
      </form>
    </div>
  );
};

export default Login;
