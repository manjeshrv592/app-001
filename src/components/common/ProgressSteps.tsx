import React from "react";
import FloatingIcon from "./FloatingIcon";

interface ProgressStepsProps {
  steps: string[];
  color: "blue" | "green" | "purple" | "orange" | "red";
  title?: string;
  className?: string;
}

const ProgressSteps: React.FC<ProgressStepsProps> = ({
  steps,
  color,
  title = "Progress Steps:",
  className
}) => {
  const stepColors = ['bg-green-400', 'bg-yellow-400', 'bg-purple-400'];

  return (
    <div className={`space-y-3 pt-4 ${className || ''}`}>
      <h4 className="text-fluid-sm font-semibold text-foreground flex items-center gap-2">
        <FloatingIcon emoji="🚀" size="sm" color={color} />
        {title}
      </h4>
      
      <div className="space-y-2">
        {steps.map((step, stepIndex) => (
          <div key={stepIndex} className="flex items-start gap-3">
            <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
              stepColors[stepIndex] || 'bg-gray-400'
            }`}></div>
            <p className="text-fluid-sm text-muted-foreground leading-relaxed">
              {step}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressSteps;
