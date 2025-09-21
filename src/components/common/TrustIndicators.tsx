import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface TrustIndicatorsProps {
  avatarCount?: number;
  rating?: number;
  maxRating?: number;
  ratingText?: string;
  happyFamiliesText?: string;
  className?: string;
}

const TrustIndicators: React.FC<TrustIndicatorsProps> = ({
  avatarCount = 4,
  rating = 4.9,
  maxRating = 5,
  ratingText = "rating",
  happyFamiliesText = "Happy families",
  className
}) => {
  const avatars = Array.from({ length: avatarCount }, (_, i) => i + 10);
  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <div className={cn(
      "flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-6 pt-4",
      className
    )}>
      {/* Happy Families Avatars */}
      <div className="flex items-center gap-2">
        <div className="flex -space-x-2">
          {avatars.map((avatarId) => (
            <Image
              key={avatarId}
              src={`https://i.pravatar.cc/32?img=${avatarId}`}
              alt={`Happy family ${avatarId - 9}`}
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover"
            />
          ))}
        </div>
        <span className="text-fluid-sm text-muted-foreground">
          {happyFamiliesText}
        </span>
      </div>

      {/* Rating Stars */}
      <div className="flex items-center gap-1">
        {stars.map((star) => (
          <svg
            key={star}
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-current"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="text-fluid-sm text-muted-foreground ml-2">
          {rating}/{maxRating} {ratingText}
        </span>
      </div>
    </div>
  );
};

export default TrustIndicators;
