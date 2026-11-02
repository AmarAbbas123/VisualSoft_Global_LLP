import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "bordered";
}

export function Card({
  className,
  variant = "default",
  children,
  ...props
}: CardProps) {
  const variantStyles = {
    default: "bg-white border border-neutral-200/80 shadow-sm rounded-2xl",
    glass: "bg-white/80 backdrop-blur-md border border-white/60 shadow-lg rounded-2xl",
    bordered: "bg-transparent border border-neutral-300 rounded-2xl",
  };

  return (
    <div className={cn(variantStyles[variant], "transition-all", className)} {...props}>
      {children}
    </div>
  );
}

