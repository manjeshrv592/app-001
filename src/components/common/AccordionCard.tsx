"use client";

import React from "react";
import GlassmorphismCard from "./GlassmorphismCard";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AccordionCardProps {
  title: string;
  content: string;
  isOpen: boolean;
  onToggle: () => void;
  variant?: "default" | "green" | "blue" | "purple" | "orange";
  iconColor?: string;
  className?: string;
}

export function AccordionCard({
  title,
  content,
  isOpen,
  onToggle,
  variant = "blue",
  iconColor = "text-blue-600",
  className = ""
}: AccordionCardProps) {
  return (
    <GlassmorphismCard 
      variant={variant} 
      size="lg" 
      hover={true}
      className={`cursor-pointer ${className}`}
    >
      <div onClick={onToggle} className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
            {title}
          </h3>
          {isOpen && (
            <div className="mt-4 pt-4 border-t border-gray-200/50">
              <p className="text-gray-600 leading-relaxed">
                {content}
              </p>
            </div>
          )}
        </div>
        <div className="flex-shrink-0 mt-1">
          {isOpen ? (
            <ChevronUp className={`w-5 h-5 ${iconColor}`} />
          ) : (
            <ChevronDown className={`w-5 h-5 ${iconColor}`} />
          )}
        </div>
      </div>
    </GlassmorphismCard>
  );
}
