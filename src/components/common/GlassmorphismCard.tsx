import React from "react";
import { cn } from "@/lib/utils";

interface GlassmorphismCardProps {
  children: React.ReactNode;
  variant?: "default" | "green" | "blue" | "purple" | "orange";
  size?: "sm" | "md" | "lg" | "xl";
  hover?: boolean;
  className?: string;
}

const GlassmorphismCard: React.FC<GlassmorphismCardProps> = ({
  children,
  variant = "default",
  size = "md",
  hover = false,
  className
}) => {
  const variantClasses = {
    default: "from-white/80 to-blue-50/80 dark:from-gray-800/80 dark:to-blue-900/80",
    green: "from-white/90 to-green-50/90 dark:from-gray-800/90 dark:to-green-900/90",
    blue: "from-white/90 to-blue-50/90 dark:from-gray-800/90 dark:to-blue-900/90",
    purple: "from-white/90 to-purple-50/90 dark:from-gray-800/90 dark:to-purple-900/90",
    orange: "from-white/90 to-orange-50/90 dark:from-gray-800/90 dark:to-orange-900/90"
  };

  const sizeClasses = {
    sm: "p-4 rounded-xl",
    md: "p-6 rounded-2xl",
    lg: "p-6 lg:p-8 rounded-2xl sm:rounded-3xl",
    xl: "p-8 rounded-3xl"
  };

  const hoverClasses = hover 
    ? "hover:shadow-2xl transition-all duration-300 hover:scale-105" 
    : "";

  return (
    <div 
      className={cn(
        "bg-gradient-to-br backdrop-blur-sm border border-white/20 shadow-xl",
        variantClasses[variant],
        sizeClasses[size],
        hoverClasses,
        className
      )}
    >
      {children}
    </div>
  );
};

export default GlassmorphismCard;
