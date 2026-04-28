import { motion } from "motion/react";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
  disabled = false,
  fullWidth = false,
  className = "",
}: ButtonProps) {
  const baseClasses = "rounded-lg font-medium transition-all duration-200";
  
  const variantClasses = {
    primary: "bg-[#2E7D32] text-white hover:bg-[#256529] active:bg-[#1d4e21]",
    secondary: "bg-[#A5D6A7] text-[#2E7D32] hover:bg-[#8bc790] active:bg-[#74b876]",
    outline: "border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#f1f8f1] active:bg-[#e3f2e3]",
  };
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };
  
  const disabledClasses = "opacity-50 cursor-not-allowed";
  const widthClass = fullWidth ? "w-full" : "";
  
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
        disabled ? disabledClasses : ""
      } ${widthClass} ${className}`}
    >
      {children}
    </motion.button>
  );
}