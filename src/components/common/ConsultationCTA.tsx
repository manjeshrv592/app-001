"use client";

import React from "react";
import GlassmorphismCard from "./GlassmorphismCard";
import FloatingIcon from "./FloatingIcon";

interface ConsultationCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  icon?: string;
  onButtonClick?: () => void;
  className?: string;
}

const ConsultationCTA: React.FC<ConsultationCTAProps> = ({
  title = "Can't Decide? We'll Help!",
  description = "Book a free consultation and we'll help you find the perfect activity match for your child's personality and interests.",
  buttonText = "Book Free Consultation 📞",
  icon = "🎯",
  onButtonClick,
  className
}) => {
  return (
    <div className={`text-center ${className || ''}`}>
      <GlassmorphismCard variant="purple" size="lg" className="max-w-2xl mx-auto">
        <div className="space-y-6">
          <FloatingIcon emoji={icon} size="lg" color="purple" className="mx-auto" />
          
          <h3 className="text-fluid-2xl font-bold text-purple-700 dark:text-purple-300">
            {title}
          </h3>
          
          <p className="text-fluid-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
          
          <button 
            onClick={onButtonClick}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer"
          >
            {buttonText}
          </button>
        </div>
      </GlassmorphismCard>
    </div>
  );
};

export default ConsultationCTA;
