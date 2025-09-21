"use client";

import { ReactNode } from 'react';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  backgroundGradient?: string;
  padding?: string;
  containerClassName?: string;
  id?: string;
}

export function SectionWrapper({
  children,
  className = '',
  backgroundGradient = 'from-blue-50 via-white to-purple-50',
  padding = 'py-16 md:py-24',
  containerClassName = 'container mx-auto px-4 relative z-10',
  id,
}: SectionWrapperProps) {
  return (
    <section id={id} className={`relative ${padding} bg-gradient-to-br ${backgroundGradient} overflow-hidden ${className}`}>
      <div className={containerClassName}>
        {children}
      </div>
    </section>
  );
}
