"use client";

import { Badge } from '../ui/badge';

interface SectionHeaderProps {
  badge: string;
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  badgeClassName?: string;
  title: string;
  titleHighlight?: string;
  titleHighlightGradient?: string;
  description: string;
  className?: string;
}

export function SectionHeader({
  badge,
  badgeVariant = 'default',
  badgeClassName = '',
  title,
  titleHighlight,
  titleHighlightGradient = 'from-blue-600 to-purple-600',
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`text-center mb-16 ${className}`}>
      <Badge 
        variant={badgeVariant}
        className={`mb-4 ${badgeClassName}`}
      >
        {badge}
      </Badge>
      
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        {title}
        {titleHighlight && (
          <span className={`block bg-gradient-to-r ${titleHighlightGradient} bg-clip-text text-transparent`}>
            {titleHighlight}
          </span>
        )}
      </h2>
      
      <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
        {description}
      </p>
    </div>
  );
}
