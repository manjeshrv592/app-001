"use client";

import React from "react";
import GlassmorphismCard from "./GlassmorphismCard";
import FloatingIcon from "./FloatingIcon";

interface ActivityProgressCardProps {
  title: string;
  ageRange: string;
  description: string;
  icon: string;
  color: "blue" | "green" | "purple" | "orange" | "red";
  nextSteps: string[];
  onLearnMore?: () => void;
  className?: string;
}

const ActivityProgressCard: React.FC<ActivityProgressCardProps> = ({
  title,
  ageRange,
  description,
  icon,
  color,
  nextSteps,
  onLearnMore,
  className
}) => {
  return (
    <div className="group relative">
      <GlassmorphismCard
        variant="default"
        size="lg"
        hover={true}
        className={`h-full ${className || ''}`}
      >
        {/* Activity Icon */}
        <div className="relative mb-6">
          <FloatingIcon
            emoji={icon}
            size="xl"
            color={color}
            animation="none"
            className="mx-auto shadow-2xl group-hover:scale-110 transition-all duration-500"
          />
          
          {/* Age Badge */}
          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
            Ages {ageRange}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h3 className="text-fluid-2xl font-bold text-foreground text-center">
            {title}
          </h3>
          
          <p className="text-fluid-base text-muted-foreground text-center leading-relaxed">
            {description}
          </p>

          {/* Progress Steps */}
          <div className="space-y-3 pt-4">
            <h4 className="text-fluid-sm font-semibold text-foreground flex items-center gap-2">
              <FloatingIcon emoji="🚀" size="sm" color={color} />
              Growth Path:
            </h4>
            
            <div className="space-y-2">
              {nextSteps.map((step, stepIndex) => (
                <div key={stepIndex} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    stepIndex === 0 ? 'bg-green-400' :
                    stepIndex === 1 ? 'bg-yellow-400' :
                    'bg-purple-400'
                  }`}></div>
                  <p className="text-fluid-sm text-muted-foreground leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button 
              onClick={onLearnMore}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>
      </GlassmorphismCard>
    </div>
  );
};

export default ActivityProgressCard;
