import React from "react";
import { cn } from "@/lib/utils";
import FloatingIcon from "./FloatingIcon";

interface JourneyStepProps {
  mainIcon: string;
  badgeIcon?: string;
  title: string;
  description: string;
  color: "green" | "blue" | "purple" | "orange";
  animation?: "bounce" | "float" | "pulse" | "none";
  badgeAnimation?: "bounce" | "float" | "pulse" | "none";
  className?: string;
}

const JourneyStep: React.FC<JourneyStepProps> = ({
  mainIcon,
  badgeIcon,
  title,
  description,
  color,
  animation = "none",
  badgeAnimation = "pulse",
  className
}) => {
  const colorClasses = {
    green: "text-green-700 dark:text-green-300",
    blue: "text-blue-700 dark:text-blue-300", 
    purple: "text-purple-700 dark:text-purple-300",
    orange: "text-orange-700 dark:text-orange-300"
  };

  const badgeColors = {
    green: "green" as const,
    blue: "yellow" as const,
    purple: "green" as const,
    orange: "pink" as const
  };

  return (
    <div className={cn("text-center group", className)}>
      <div className="relative mb-6">
        <FloatingIcon
          emoji={mainIcon}
          size="xl"
          color={color}
          animation={animation}
          className="mx-auto shadow-2xl group-hover:scale-110 transition-all duration-500"
        />
        
        {badgeIcon && (
          <FloatingIcon
            emoji={badgeIcon}
            size="sm"
            color={badgeColors[color]}
            animation={badgeAnimation}
            position="absolute -top-2 -right-2"
          />
        )}
      </div>
      
      <h3 className={cn("text-fluid-xl font-bold mb-3", colorClasses[color])}>
        {title}
      </h3>
      
      <p className="text-fluid-base text-muted-foreground">
        {description}
      </p>
    </div>
  );
};

export default JourneyStep;
