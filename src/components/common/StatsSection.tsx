import React from "react";
import { cn } from "@/lib/utils";

interface Stat {
  value: string;
  label: string;
}

interface StatsSectionProps {
  title: string;
  stats: Stat[];
  backgroundPattern?: boolean;
  className?: string;
}

const StatsSection: React.FC<StatsSectionProps> = ({
  title,
  stats,
  backgroundPattern = true,
  className
}) => {
  const backgroundIcons = ["🎨", "🏆", "🚀", "⭐"];

  return (
    <div className={cn(
      "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white text-center relative overflow-hidden",
      className
    )}>
      {/* Background Pattern */}
      {backgroundPattern && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 text-6xl animate-float-gentle">{backgroundIcons[0]}</div>
          <div className="absolute top-8 right-8 text-4xl animate-bounce">{backgroundIcons[1]}</div>
          <div className="absolute bottom-4 left-8 text-5xl animate-pulse-playful">{backgroundIcons[2]}</div>
          <div className="absolute bottom-8 right-4 text-3xl animate-float-gentle">{backgroundIcons[3]}</div>
        </div>
      )}
      
      <div className="relative z-10">
        <h3 className="text-fluid-2xl font-bold mb-8">
          {title}
        </h3>
        
        <div className={cn(
          "grid gap-6",
          stats.length === 2 ? "grid-cols-2" :
          stats.length === 3 ? "grid-cols-3" :
          stats.length === 4 ? "grid-cols-2 md:grid-cols-4" :
          "grid-cols-2 md:grid-cols-3"
        )}>
          {stats.map((stat, index) => (
            <div key={index} className="group">
              <div className="text-fluid-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-fluid-sm opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
