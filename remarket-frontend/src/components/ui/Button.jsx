import React from "react";

const Button = ({ children, onClick, type = "button", className = "" }) => {
  return (

    <button type={type} onClick={onClick} className={`h-[40px] px-2.5 bg-secondary rounded-[12px] text-primary transition-all duration-200 cursor-pointer active:scale-95 hover:outline-1 shadow-[0px_1px_2px_rgba(0,0,0,0.3),0px_2px_6px_2px_rgba(0,0,0,0.15)]   hover:border-[0.1rem]  hover:outline-secondary hover:bg-primary hover:text-secondary flex items-center justify-center font-medium ${className}`}>
      {children}
    </button>
  );
};

export default Button;
