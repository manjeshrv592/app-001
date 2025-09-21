import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "info";
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = "default", 
  className 
}) => {
  const baseClasses = "inline-flex items-center px-4 py-2 rounded-full border text-fluid-sm font-medium";
  
  const variantClasses = {
    default: "bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300",
    success: "bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/50 dark:to-emerald-900/50 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300",
    warning: "bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/50 dark:to-orange-900/50 border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-300",
    info: "bg-gradient-to-r from-cyan-100 to-blue-100 dark:from-cyan-900/50 dark:to-blue-900/50 border-cyan-200 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300"
  };

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  );
};

export default Badge;
