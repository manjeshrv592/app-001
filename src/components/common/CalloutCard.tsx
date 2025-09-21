"use client";

import React from "react";
import GlassmorphismCard from "./GlassmorphismCard";
import { CTAButton } from "./CTAButton";

interface CalloutCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  buttonOnClick?: () => void;
  buttonGradient?: string;
  variant?: "default" | "green" | "blue" | "purple" | "orange";
  layout?: "horizontal" | "vertical";
  className?: string;
}

export function CalloutCard({
  icon,
  title,
  description,
  buttonText,
  buttonHref,
  buttonOnClick,
  buttonGradient = "from-blue-600 to-purple-600",
  variant = "green",
  layout = "horizontal",
  className = ""
}: CalloutCardProps) {
  const isHorizontal = layout === "horizontal";

  return (
    <GlassmorphismCard variant={variant} size="xl" className={`text-center ${className}`}>
      <div className={`flex ${isHorizontal ? 'flex-col md:flex-row' : 'flex-col'} items-center justify-center gap-6`}>
        <div className={`p-4 bg-gradient-to-r ${buttonGradient} rounded-full`}>
          {icon}
        </div>
        <div className={isHorizontal ? 'flex-1' : ''}>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {title}
          </h3>
          <p className="text-gray-600 text-lg">
            {description}
          </p>
        </div>
        <CTAButton
          href={buttonHref}
          onClick={buttonOnClick}
          gradient={buttonGradient}
          size="lg"
          className="whitespace-nowrap"
        >
          {buttonText}
        </CTAButton>
      </div>
    </GlassmorphismCard>
  );
}
