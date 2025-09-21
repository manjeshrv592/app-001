"use client";

import React from "react";
import Badge from "@/components/common/Badge";
import ActivityCard from "@/components/common/ActivityCard";
import ProgressPathCarousel from "@/components/common/ProgressPathCarousel";
import TrustIndicators from "@/components/common/TrustIndicators";
import CTAButtons from "@/components/common/CTAButtons";
import FloatingIcon from "@/components/common/FloatingIcon";

const HeroSection: React.FC = () => {
  // Activity data
  const activities = [
    { emoji: "🏊‍♀️", title: "Swimming", ageRange: "Ages 4-16", color: "blue" as const, animation: "bounce" as const },
    { emoji: "🏏", title: "Cricket", ageRange: "Ages 6-18", color: "green" as const, animation: "float" as const },
    { emoji: "💃", title: "Dance", ageRange: "Ages 3-17", color: "purple" as const, animation: "pulse" as const },
    { emoji: "🤖", title: "Robotics", ageRange: "Ages 8-16", color: "orange" as const, animation: "bounce" as const }
  ];

  // CTA buttons data
  const ctaButtons = [
    {
      text: "Browse Activities",
      icon: (
        <svg
          className="ml-2 h-4 w-4 sm:h-5 sm:w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
      )
    },
    {
      text: "🎁 Gift a Trial",
      variant: "outline" as const
    }
  ];

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950 dark:via-purple-950 dark:to-pink-950 pt-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse-playful"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float-gentle"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-yellow-400/10 to-orange-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-responsive section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh] lg:min-h-[80vh]">
          {/* Content Side */}
          <div className="space-y-8">
            {/* Badge */}
            <Badge>
              🌟 Trusted by 1000+ families
            </Badge>

            {/* Headline */}
            <h1 className="text-fluid-5xl font-bold text-foreground leading-tight">
              Give Your Kid{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Skills That Stick
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-fluid-xl text-muted-foreground leading-relaxed max-w-2xl">
              Fun extracurricular classes in{" "}
              <span className="font-semibold text-blue-600">Swimming</span>,{" "}
              <span className="font-semibold text-green-600">Cricket</span>,{" "}
              <span className="font-semibold text-purple-600">Dance</span>,{" "}
              <span className="font-semibold text-orange-600">Robotics</span> &
              more — with clear progress paths if they want to take it further.
            </p>

            {/* CTA Buttons */}
            <CTAButtons buttons={ctaButtons} />

            {/* Trust Indicators */}
            <TrustIndicators />
          </div>

          {/* Visual Side */}
          <div className="relative mt-8 lg:mt-0">
            {/* Main Illustration Container */}
            <div className="relative bg-gradient-to-br from-white/80 to-blue-50/80 dark:from-gray-800/80 dark:to-blue-900/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm border border-white/20 shadow-2xl">
              {/* Activity Icons Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                {activities.map((activity, index) => (
                  <ActivityCard
                    key={index}
                    emoji={activity.emoji}
                    title={activity.title}
                    ageRange={activity.ageRange}
                    color={activity.color}
                    animation={activity.animation}
                  />
                ))}
              </div>

              {/* Progress Path Carousel */}
              <ProgressPathCarousel />
            </div>

            {/* Floating Elements */}
            <FloatingIcon
              emoji="⭐"
              size="lg"
              color="pink"
              animation="bounce"
              position="absolute -top-2 -right-2 sm:-top-4 sm:-right-4"
              className="text-white shadow-lg"
            />

            <FloatingIcon
              emoji="🎯"
              size="md"
              color="cyan"
              animation="pulse"
              position="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4"
              className="text-white shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
