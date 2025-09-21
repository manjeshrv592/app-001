"use client";

import GlassmorphismCard from './GlassmorphismCard';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

interface PricingCardProps {
  title: string;
  price: string;
  duration: string;
  originalPrice?: string;
  savings?: string;
  features: string[];
  isPopular?: boolean;
  variant?: 'trial' | 'starter' | 'growth' | 'pro';
  onSelect?: () => void;
}

const variantStyles = {
  trial: {
    gradient: 'from-blue-400 to-cyan-400',
    border: 'border-blue-200',
    button: 'bg-blue-500 hover:bg-blue-600',
  },
  starter: {
    gradient: 'from-green-400 to-emerald-400',
    border: 'border-green-200',
    button: 'bg-green-500 hover:bg-green-600',
  },
  growth: {
    gradient: 'from-orange-400 to-yellow-400',
    border: 'border-orange-200',
    button: 'bg-orange-500 hover:bg-orange-600',
  },
  pro: {
    gradient: 'from-purple-400 to-pink-400',
    border: 'border-purple-200',
    button: 'bg-purple-500 hover:bg-purple-600',
  },
};

export function PricingCard({
  title,
  price,
  duration,
  originalPrice,
  savings,
  features,
  isPopular = false,
  variant = 'starter',
  onSelect,
}: PricingCardProps) {
  const styles = variantStyles[variant];

  return (
    <div className={`relative ${isPopular ? 'scale-105 z-10' : ''}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
          <Badge className={`bg-gradient-to-r ${styles.gradient} text-white px-4 py-1 text-sm font-semibold shadow-lg`}>
            Most Popular
          </Badge>
        </div>
      )}
      
      <GlassmorphismCard className={`p-6 h-full transition-all duration-300 hover:scale-105 ${styles.border} ${isPopular ? 'ring-2 ring-offset-2 ring-opacity-50' : ''}`}>
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
          <div className="mb-4">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-3xl font-bold text-gray-900">{price}</span>
              {duration && (
                <span className="text-gray-600 text-sm">/ {duration}</span>
              )}
            </div>
            {originalPrice && (
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="text-gray-500 line-through text-sm">{originalPrice}</span>
                {savings && (
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                    {savings}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className={`rounded-full p-1 bg-gradient-to-r ${styles.gradient}`}>
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-gray-700 text-sm">{feature}</span>
            </div>
          ))}
        </div>

        <Button
          onClick={onSelect}
          className={`w-full ${styles.button} text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1`}
        >
          Choose {title}
        </Button>
      </GlassmorphismCard>
    </div>
  );
}
