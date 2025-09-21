"use client";

import React from "react";

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'busy' | 'away';
  text: string;
  showDot?: boolean;
  className?: string;
}

export function StatusIndicator({
  status,
  text,
  showDot = true,
  className = ""
}: StatusIndicatorProps) {
  const statusConfig = {
    online: {
      color: "bg-green-500",
      animation: "animate-pulse"
    },
    offline: {
      color: "bg-gray-500",
      animation: ""
    },
    busy: {
      color: "bg-red-500",
      animation: "animate-pulse"
    },
    away: {
      color: "bg-yellow-500",
      animation: ""
    }
  };

  const config = statusConfig[status];

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {showDot && (
        <div className={`w-3 h-3 ${config.color} rounded-full ${config.animation}`}></div>
      )}
      <span className="text-gray-900 font-semibold">{text}</span>
    </div>
  );
}
