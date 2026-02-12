import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "accent" | "success";
  children: React.ReactNode;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border border-slate-300/50",
    primary: "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 border border-blue-300/50",
    secondary: "bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-700 border border-emerald-300/50",
    accent: "bg-gradient-to-r from-purple-100 to-purple-200 text-purple-700 border border-purple-300/50",
    success: "bg-gradient-to-r from-green-100 to-green-200 text-green-700 border border-green-300/50",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-sm transition-all duration-200 hover:scale-105",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
