import React from "react";
import { FormSelectProps } from "../../types/globalTypes";

const FormSelect = ({
  options,
  label,
  name,
  error = false,
  errorMessage = "",
  onChange,
}: FormSelectProps) => {
  return (
    <div>
      <label htmlFor={name} className={`${error ? "text-red-500" : ""}`}>
        {label}
      </label>
      <select
        onChange={(e) => {
          console.log("test", e.target.value);
          onChange(String(e.target.value));
        }}
        className={`border  rounded outline-0 w-full p-2 transition-all ${
          error ? "border-red-500" : "border-gray-400"
        }`}
        aria-label={label}
        name={name}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="text-red-500">{errorMessage}</span>}
    </div>
  );
};

export default FormSelect;
