"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

interface ProgressLevel {
  level: string;
  description: string;
  color: "green" | "yellow" | "red";
}

interface ProgressPathCarouselProps {
  levels?: ProgressLevel[];
  autoplayDelay?: number;
  className?: string;
}

const defaultLevels: ProgressLevel[] = [
  {
    level: "Beginner Level",
    description: "Foundation skills & fun introduction",
    color: "green"
  },
  {
    level: "Intermediate Level", 
    description: "Skill development & technique focus",
    color: "yellow"
  },
  {
    level: "Advanced Level",
    description: "Competition ready & mastery", 
    color: "red"
  }
];

const ProgressPathCarousel: React.FC<ProgressPathCarouselProps> = ({
  levels = defaultLevels,
  autoplayDelay = 3000,
  className
}) => {
  const plugin = React.useRef(
    Autoplay({ delay: autoplayDelay, stopOnInteraction: true })
  );

  const colorClasses = {
    green: {
      bg: "bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/30 dark:to-blue-900/30",
      border: "border-green-200 dark:border-green-800",
      text: "text-green-800 dark:text-green-200",
      description: "text-green-700 dark:text-green-300",
      dot: "bg-green-400"
    },
    yellow: {
      bg: "bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30",
      border: "border-yellow-200 dark:border-yellow-800", 
      text: "text-yellow-800 dark:text-yellow-200",
      description: "text-yellow-700 dark:text-yellow-300",
      dot: "bg-orange-400"
    },
    red: {
      bg: "bg-gradient-to-r from-red-50 to-purple-50 dark:from-red-900/30 dark:to-purple-900/30",
      border: "border-red-200 dark:border-red-800",
      text: "text-red-800 dark:text-red-200", 
      description: "text-red-700 dark:text-red-300",
      dot: "bg-red-400"
    }
  };

  return (
    <div className={cn("mt-4 sm:mt-6 overflow-hidden", className)}>
      <h4 className="text-fluid-sm font-medium text-foreground mb-3">
        Clear Progress Paths
      </h4>
      <div className="max-w-full">
        <Carousel className="w-full max-w-full" plugins={[plugin.current]}>
          <CarouselContent className="-ml-2 md:-ml-4">
            {levels.map((level, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4">
                <div className={cn(
                  "p-3 sm:p-4 rounded-lg sm:rounded-xl border",
                  colorClasses[level.color].bg,
                  colorClasses[level.color].border
                )}>
                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "text-xs sm:text-fluid-sm font-medium",
                      colorClasses[level.color].text
                    )}>
                      {level.level}
                    </span>
                    <div className={cn(
                      "w-2 h-2 rounded-full flex-shrink-0",
                      colorClasses[level.color].dot
                    )}></div>
                  </div>
                  <p className={cn(
                    "text-xs mt-1",
                    colorClasses[level.color].description
                  )}>
                    {level.description}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Carousel Dots */}
      <div className="flex justify-center space-x-2 mt-3">
        {levels.map((level, index) => (
          <div 
            key={index}
            className={cn("w-2 h-2 rounded-full", colorClasses[level.color].dot)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ProgressPathCarousel;
