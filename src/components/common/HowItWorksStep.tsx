"use client";

import GlassmorphismCard from './GlassmorphismCard';
import { Badge } from '../ui/badge';

interface HowItWorksStepProps {
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
  variant?: 'blue' | 'green' | 'purple' | 'orange';
  isLast?: boolean;
}

const variantStyles = {
  blue: {
    gradient: 'from-blue-400 to-cyan-400',
    border: 'border-blue-200',
    bg: 'bg-blue-50',
  },
  green: {
    gradient: 'from-green-400 to-emerald-400',
    border: 'border-green-200',
    bg: 'bg-green-50',
  },
  purple: {
    gradient: 'from-purple-400 to-pink-400',
    border: 'border-purple-200',
    bg: 'bg-purple-50',
  },
  orange: {
    gradient: 'from-orange-400 to-yellow-400',
    border: 'border-orange-200',
    bg: 'bg-orange-50',
  },
};

export function HowItWorksStep({
  stepNumber,
  title,
  description,
  icon,
  variant = 'blue',
  isLast = false,
}: HowItWorksStepProps) {
  const styles = variantStyles[variant];

  return (
    <div className="relative flex flex-col items-center">
      {/* Step Card */}
      <GlassmorphismCard className={`p-6 text-center transition-all duration-300 hover:scale-105 ${styles.border} w-full max-w-sm`}>
        {/* Step Number Badge */}
        <div className="flex justify-center mb-4">
          <Badge className={`bg-gradient-to-r ${styles.gradient} text-white px-4 py-2 text-lg font-bold rounded-full`}>
            {stepNumber}
          </Badge>
        </div>

        {/* Icon */}
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${styles.bg} flex items-center justify-center text-3xl`}>
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </GlassmorphismCard>

      {/* Connecting Arrow (not shown for last step) */}
      {!isLast && (
        <div className="hidden lg:block absolute -right-8 top-1/2 transform -translate-y-1/2 z-10">
          <div className={`w-16 h-1 bg-gradient-to-r ${styles.gradient} rounded-full relative`}>
            <div className={`absolute -right-2 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-t-2 border-b-2 border-transparent border-l-current`} 
                 style={{ color: 'rgb(59, 130, 246)' }}>
            </div>
          </div>
        </div>
      )}

      {/* Mobile connecting line */}
      {!isLast && (
        <div className="lg:hidden w-1 h-8 bg-gradient-to-b from-gray-300 to-gray-400 rounded-full mt-4 mb-4"></div>
      )}
    </div>
  );
}
