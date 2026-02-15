"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white border-4 border-black shadow-brutal rounded-xl p-4",
        hover && "transition-all duration-200 hover:translate-x-1 hover:-translate-y-1 hover:shadow-brutal-hover cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
