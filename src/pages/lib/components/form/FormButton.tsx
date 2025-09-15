import React from "react";
import { FormButtonTypes } from "../../types/globalTypes";

const FormButton = ({
  children,
  type = "button",
  onClick,
  disabled = false,
  variant = "primary",
}: FormButtonTypes) => {
  return (
    <button
      className={`outline-0 border-0 ${
        disabled
          ? "bg-gray-400"
          : variant === "primary"
          ? "bg-[#26bbed]"
          : "bg-red-500"
      } py-2 px-4 rounded text-white cursor-pointer transition-all`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default FormButton;
