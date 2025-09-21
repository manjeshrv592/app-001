"use client";

import React from "react";

interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  gradient?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  external?: boolean;
}

export function CTAButton({
  children,
  onClick,
  href,
  gradient = "from-blue-600 to-purple-600",
  size = "md",
  className = "",
  external = false
}: CTAButtonProps) {
  const sizeClasses = {
    sm: "px-6 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg"
  };

  const baseClasses = `
    bg-gradient-to-r ${gradient} text-white rounded-full font-semibold 
    hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer 
    whitespace-nowrap ${sizeClasses[size]} ${className}
  `.trim();

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : "_self"}
        rel={external ? "noopener noreferrer" : undefined}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
}
