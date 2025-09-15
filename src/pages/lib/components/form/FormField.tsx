import React from "react";
import { FormFieldProps } from "../../types/globalTypes";

const FormField = ({
  label,
  name,
  type = "text",
  error = false,
  errorMessage = "",
  onchange,
  value,
}: FormFieldProps) => {
  return (
    <div className="">
      <label htmlFor={name} className={`${error ? "text-red-500" : ""}`}>
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => {
            onchange(e.target.value);
          }}
          className={`border  rounded outline-0 w-full p-2 transition-all ${
            error ? "border-red-500" : "border-gray-400"
          }`}
          aria-label={label}
          placeholder=""
          name={name}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => {
            onchange(e.target.value);
          }}
          className={`border  rounded outline-0 w-full p-2 transition-all ${
            error ? "border-red-500" : "border-gray-400"
          }`}
          aria-label={label}
          placeholder=""
          name={name}
          type={type}
        />
      )}

      {error && <span className="text-red-500">{errorMessage}</span>}
    </div>
  );
};

export default FormField;
