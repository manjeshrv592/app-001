import React from "react";
import { cn } from "@/lib/utils";
import FloatingIcon from "./FloatingIcon";
import GlassmorphismCard from "./GlassmorphismCard";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  color: "blue" | "green" | "purple" | "orange";
  layout?: "horizontal" | "vertical";
  iconAnimation?: "bounce" | "float" | "pulse" | "none";
  className?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  color,
  layout = "horizontal",
  iconAnimation = "none",
  className
}) => {
  const colorClasses = {
    blue: "text-blue-700 dark:text-blue-300",
    green: "text-green-700 dark:text-green-300",
    purple: "text-purple-700 dark:text-purple-300",
    orange: "text-orange-700 dark:text-orange-300"
  };

  const cardVariants = {
    blue: "blue" as const,
    green: "green" as const,
    purple: "purple" as const,
    orange: "orange" as const
  };

  if (layout === "vertical") {
    return (
      <GlassmorphismCard
        variant={cardVariants[color]}
        size="md"
        hover={true}
        className={cn("text-center", className)}
      >
        <FloatingIcon
          emoji={icon}
          size="lg"
          color={color}
          animation={iconAnimation}
          className="mx-auto mb-4 group-hover:animate-bounce"
        />
        
        <h3 className={cn("text-fluid-base font-semibold mb-2", colorClasses[color])}>
          {title}
        </h3>
        
        <p className="text-fluid-sm text-muted-foreground">
          {description}
        </p>
      </GlassmorphismCard>
    );
  }

  return (
    <GlassmorphismCard
      variant={cardVariants[color]}
      size="md"
      hover={true}
      className={cn("group", className)}
    >
      <div className="flex items-start gap-4">
        <FloatingIcon
          emoji={icon}
          size="lg"
          color={color}
          animation={iconAnimation}
          className="shadow-lg group-hover:animate-bounce"
        />
        
        <div className="flex-1">
          <h4 className={cn("text-fluid-lg font-bold mb-2", colorClasses[color])}>
            {title}
          </h4>
          <p className="text-fluid-base text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </GlassmorphismCard>
  );
};

export default FeatureCard;
