"use html";
"use client";

import React from "react";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  error,
  name,
  ...props
}) => {
  return (
    <div className="w-full">
      <label className="block mb-1 text-graphite/80 text-[11px] font-bold uppercase">
        {label}
      </label>
      <input
        name={name}
        {...props}
        className={`w-full bg-sand border-3 p-1.5 focus:outline-none transition-colors text-xs font-bold uppercase ${
          error ? "border-terracotta" : "border-graphite"
        }`}
      />
      {error && (
        <p className="text-terracotta text-[9px] mt-1 lowercase font-sans font-bold">
          ! {error}
        </p>
      )}
    </div>
  );
};
