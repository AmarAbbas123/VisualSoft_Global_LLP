import React, { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold rounded-[10px] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233DFF] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

    const variantStyles = {
      primary:
        "bg-[#233DFF] text-white border border-[#233DFF] hover:bg-[#1D35DD] hover:border-[#1D35DD] hover:shadow-[0_8px_20px_rgba(35,61,255,0.25)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]",
      secondary:
        "bg-white text-neutral-900 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0",
      outline:
        "border border-[#233DFF] text-[#233DFF] bg-transparent hover:bg-[#233DFF] hover:text-white hover:border-[#1D35DD] hover:shadow-[0_8px_20px_rgba(35,61,255,0.25)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]",
      ghost:
        "text-neutral-700 hover:text-[#233DFF] hover:bg-neutral-100/60 active:bg-neutral-200/60",
      dark:
        "bg-neutral-900 text-white hover:bg-neutral-800 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0",
    };

    const sizeStyles = {
      sm: "h-9 px-4 text-xs tracking-wide",
      md: "min-h-12 px-6 text-sm tracking-wide",
      lg: "min-h-14 px-8 text-base tracking-wide",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

