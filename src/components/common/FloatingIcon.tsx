import React from "react";
import { cn } from "@/lib/utils";

interface FloatingIconProps {
  emoji: string;
  size?: "sm" | "md" | "lg" | "xl";
  color: "blue" | "green" | "purple" | "orange" | "pink" | "yellow" | "cyan" | "red";
  animation?: "bounce" | "float" | "pulse" | "none";
  position?: string;
  className?: string;
}

const FloatingIcon: React.FC<FloatingIconProps> = ({
  emoji,
  size = "md",
  color,
  animation = "none",
  position,
  className
}) => {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-xl",
    lg: "w-16 h-16 text-2xl",
    xl: "w-24 h-24 text-4xl"
  };

  const colorClasses = {
    blue: "from-blue-400 to-blue-600",
    green: "from-green-400 to-green-600",
    purple: "from-purple-400 to-purple-600",
    orange: "from-orange-400 to-orange-600",
    pink: "from-pink-400 to-pink-600",
    yellow: "from-yellow-400 to-yellow-600",
    cyan: "from-cyan-400 to-cyan-600",
    red: "from-red-400 to-red-600"
  };

  const animationClasses = {
    bounce: "animate-bounce",
    float: "animate-float-gentle",
    pulse: "animate-pulse-playful",
    none: ""
  };

  return (
    <div 
      className={cn(
        "bg-gradient-to-br rounded-full flex items-center justify-center shadow-lg",
        sizeClasses[size],
        `bg-gradient-to-br ${colorClasses[color]}`,
        animationClasses[animation],
        position,
        className
      )}
    >
      {emoji}
    </div>
  );
};

export default FloatingIcon;
