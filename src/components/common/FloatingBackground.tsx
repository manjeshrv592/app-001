"use client";

import FloatingIcon from './FloatingIcon';

interface FloatingElement {
  emoji: string;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'pink' | 'yellow' | 'cyan' | 'red';
  position: string;
  className?: string;
}

interface FloatingBackgroundProps {
  elements: FloatingElement[];
  opacity?: number;
  size?: string;
}

export function FloatingBackground({ 
  elements, 
  opacity = 20,
  size = 'text-2xl'
}: FloatingBackgroundProps) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {elements.map((element, index) => (
        <FloatingIcon
          key={index}
          emoji={element.emoji}
          color={element.color}
          className={`absolute ${element.position} ${size} opacity-${opacity} ${element.className || ''}`}
        />
      ))}
    </div>
  );
}
