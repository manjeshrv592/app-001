import React from "react";
import { cn } from "@/lib/utils";

interface AgeBadgeProps {
  ageRange: string;
  variant?: "default" | "compact";
  position?: string;
  className?: string;
}

const AgeBadge: React.FC<AgeBadgeProps> = ({
  ageRange,
  variant = "default",
  position = "absolute -top-2 -right-2",
  className
}) => {
  const baseClasses = "bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold rounded-full shadow-lg";
  
  const variantClasses = {
    default: "text-xs px-2 py-1",
    compact: "text-xs px-1.5 py-0.5"
  };

  return (
    <div className={cn(
      baseClasses,
      variantClasses[variant],
      position,
      className
    )}>
      Ages {ageRange}
    </div>
  );
};

export default AgeBadge;
