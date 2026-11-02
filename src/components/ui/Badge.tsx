import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "brand" | "neutral" | "outline" | "ghost";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "brand",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center font-semibold uppercase tracking-wider rounded-full transition-colors";

  const variantStyles = {
    brand: "bg-[#233DFF]/10 text-[#233DFF] border border-[#233DFF]/20",
    neutral: "bg-neutral-100 text-neutral-700 border border-neutral-200",
    outline: "bg-transparent text-neutral-700 border border-neutral-300",
    ghost: "bg-transparent text-[#233DFF]",
  };

  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-[11px]",
    md: "px-3.5 py-1 text-xs",
  };

  return (
    <span
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </span>
  );
}

