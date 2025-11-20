import React, { ButtonHTMLAttributes, ReactNode } from "react";

// Define interface for Button props
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "shadow" | "outline" | "solid"; // can expand later
  color?: "danger" | "primary" | "secondary"; // can expand later
}

const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  variant = "solid",
  color = "primary",
  ...props
}) => {
  // Base class
  let baseClass =
    "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center justify-center";

  // Variant classes
  if (variant === "shadow") {
    baseClass += " shadow-md";
  }

  // Color classes
  let colorClass = "";
  switch (color) {
    case "danger":
      colorClass = "bg-[#ff083e] hover:bg-[#ff365e] text-white";
      if (variant === "shadow") colorClass += " shadow-lg shadow-red-900/50";
      break;
    case "primary":
      colorClass = "bg-blue-600 hover:bg-blue-700 text-white";
      if (variant === "shadow") colorClass += " shadow-lg shadow-blue-900/50";
      break;
    case "secondary":
      colorClass = "bg-gray-600 hover:bg-gray-700 text-white";
      if (variant === "shadow") colorClass += " shadow-lg shadow-gray-900/50";
      break;
  }

  return (
    <button className={`${baseClass} ${colorClass} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
