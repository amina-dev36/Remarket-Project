import React from "react";
import { useNavigate } from "react-router-dom";
import AppLogo from "../components/ui/AppLogo";
import { assets } from "../assets/assets";
import Button from "../components/ui/Button";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="px-4 py-3">
        <AppLogo />
      </div>

      <div className="my-2 mx-4 lg:mx-6 flex flex-col lg:flex-row items-center border-secondary border-[1px] rounded-[12px] overflow-hidden">
        <div className="py-10 lg:py-[109px] px-6 lg:ms-[95px] flex-1">
          <div className="gap-[2px]">
            <h2 className="text-gray font-title w-full lg:w-[603px] leading-tight lg:leading-[45px] text-[28px] lg:text-[30px] font-medium tracking-[0.02em] my-2">
              Sell Smarter on{" "}
              <span className="text-secondary text-[40px] lg:text-[45px]">
                ReMarket
              </span>
            </h2>

            <p className="text-gray font-text text-[12px] max-w-[528px] leading-[20px] tracking-[0.03em] text-justify">
              At Remarket, we believe in giving quality items a second life by
              connecting them with people who value them. Our platform
              eliminates the stress of traditional selling by offering protected
              payments, verified user profiles, and an integrated shipping
              system. Whether you are a first-time seller or an experienced pro,
              we provide the credibility you need to turn your passion into a
              thriving digital shop.
            </p>
          </div>

          <div className="flex flex-row py-6 gap-6">
            <Button
              className="w-[179px]"
              onClick={() => navigate("/auth/register")}
            >
              Register
            </Button>
            <Button
              className="w-[179px]"
              variant="outline"
              onClick={() => navigate("/auth/login")}
            >
              Login
            </Button>
          </div>

          <div className="flex items-center w-full lg:w-[433px] gap-1">
            <div className="flex -space-x-3">
              <img
                src={assets.user_4}
                alt="user"
                className="w-8 h-8 rounded-full border border-primary"
              />
              <img
                src={assets.user_3}
                alt="user"
                className="w-8 h-8 rounded-full border border-primary"
              />
              <img
                src={assets.user_2}
                alt="user"
                className="w-8 h-8 rounded-full border border-primary"
              />
              <img
                src={assets.user_1}
                alt="user"
                className="w-8 h-8 rounded-full border border-primary"
              />
            </div>
            <p className="text-gray font-content text-sm ml-2">
              Used by 100 Sellers
            </p>
          </div>
        </div>

        {/* Right side: Image */}
        <div className="p-6 lg:p-[10px] flex-1 flex justify-center">
          <img
            src={assets.welcome_image}
            alt="welcome image"
            className="w-full lg:w-[410px] rounded-[12px] opacity-100 object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
