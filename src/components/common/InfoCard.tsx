"use client";

import React from "react";
import GlassmorphismCard from "./GlassmorphismCard";

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  gradient?: string;
  variant?: "default" | "green" | "blue" | "purple" | "orange";
  external?: boolean;
  className?: string;
}

export function InfoCard({
  icon,
  label,
  value,
  href,
  gradient = "from-blue-600 to-indigo-600",
  variant = "blue",
  external = false,
  className = ""
}: InfoCardProps) {
  const content = (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/50 transition-all duration-300 cursor-pointer">
      <div className={`p-3 rounded-full bg-gradient-to-r ${gradient} text-white`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-gray-900 font-semibold">{value}</p>
      </div>
    </div>
  );

  const cardContent = (
    <GlassmorphismCard variant={variant} size="lg" hover={true} className={className}>
      {content}
    </GlassmorphismCard>
  );

  if (href) {
    return (
      <a href={href} target={external ? "_blank" : "_self"} rel={external ? "noopener noreferrer" : undefined}>
        {cardContent}
      </a>
    );
  }

  return cardContent;
}
