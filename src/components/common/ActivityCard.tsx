import React from "react";
import { cn } from "@/lib/utils";

interface ActivityCardProps {
  emoji: string;
  title: string;
  ageRange: string;
  color: "blue" | "green" | "purple" | "orange";
  animation?: "bounce" | "float" | "pulse";
  className?: string;
}

const ActivityCard: React.FC<ActivityCardProps> = ({
  emoji,
  title,
  ageRange,
  color,
  animation,
  className
}) => {
  const colorClasses = {
    blue: "bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-800 dark:to-blue-900 text-blue-700 dark:text-blue-300",
    green: "bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-900 text-green-700 dark:text-green-300",
    purple: "bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-800 dark:to-purple-900 text-purple-700 dark:text-purple-300",
    orange: "bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-800 dark:to-orange-900 text-orange-700 dark:text-orange-300"
  };

  const ageRangeColorClasses = {
    blue: "text-blue-600 dark:text-blue-400",
    green: "text-green-600 dark:text-green-400",
    purple: "text-purple-600 dark:text-purple-400",
    orange: "text-orange-600 dark:text-orange-400"
  };

  const animationClasses = {
    bounce: "bounce-gentle",
    float: "float-gentle",
    pulse: "pulse-playful"
  };

  return (
    <div 
      className={cn(
        "rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 text-center transform hover:scale-105 transition-transform duration-300",
        colorClasses[color],
        animation && animationClasses[animation],
        className
      )}
    >
      <div className="text-2xl sm:text-3xl lg:text-4xl mb-2 sm:mb-3">
        {emoji}
      </div>
      <h3 className="font-semibold text-xs sm:text-sm lg:text-fluid-sm">
        {title}
      </h3>
      <p className={cn("text-xs mt-1", ageRangeColorClasses[color])}>
        {ageRange}
      </p>
    </div>
  );
};

export default ActivityCard;
