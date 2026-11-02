import React from "react";

export interface VisualSoftLogoProps {
  className?: string;
  alt?: string;
}

/**
 * VisualSoftLogo
 * Renders the official high-resolution PNG logo extracted from https://visualsoft-inc.com/.
 * The original PNG is white on transparent background.
 * When rendered on light backgrounds (not text-white), it uses `brightness-0` to render in crisp dark black.
 * When rendered on dark backgrounds (`text-white`), it renders in pure white.
 */
export default function VisualSoftLogo({
  className = "h-8 w-auto text-dark-neutral",
  alt = "VisualSoft",
}: VisualSoftLogoProps) {
  const isWhite = className.includes("text-white");

  return (
    <img
      src="/images/logo/visualsoft-logo.png"
      alt={alt}
      width={901}
      height={257}
      className={`object-contain transition-all duration-300 ${!isWhite ? "brightness-0" : ""} ${className}`}
    />
  );
}
