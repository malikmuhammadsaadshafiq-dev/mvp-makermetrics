"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  disabled,
  type = "button",
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-wide transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-coral border-4 border-black text-black shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 hover:shadow-brutal active:shadow-none active:translate-x-0 active:translate-y-0",
    secondary: "bg-white border-4 border-black text-black shadow-brutal-sm hover:translate-x-1 hover:-translate-y-1 hover:shadow-brutal active:shadow-none active:translate-x-0 active:translate-y-0",
    ghost: "bg-transparent border-4 border-transparent text-black hover:bg-black/5",
  };
  
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-9 px-4 text-sm",
    lg: "h-11 px-6 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );
}