"use client";

import React from "react";
import Badge from "@/components/common/Badge";
import ActivityProgressCard from "@/components/common/ActivityProgressCard";
import ConsultationCTA from "@/components/common/ConsultationCTA";
import FloatingIcon from "@/components/common/FloatingIcon";

interface Activity {
  id: string;
  title: string;
  ageRange: string;
  short: string;
  image: string;
  nextSteps: string[];
}

const ActivitiesSection: React.FC = () => {
  const activities: Activity[] = [
    {
      id: "swimming",
      title: "Swimming",
      ageRange: "4–14",
      short: "Water confidence, strokes & safety.",
      image: "/images/swimming.jpg",
      nextSteps: [
        "Short term: water safety + stroke basics",
        "Medium term: squad training & district meets",
        "Career track: lifeguard, coach, or competitive swimmer"
      ]
    },
    {
      id: "cricket",
      title: "Cricket",
      ageRange: "5–16",
      short: "Batting, bowling & match play.",
      image: "/images/cricket.jpg",
      nextSteps: [
        "Short term: batting/bowling basics",
        "Medium term: join local leagues",
        "Career track: academy → state team → pro cricket"
      ]
    },
    {
      id: "dance",
      title: "Dance",
      ageRange: "4–16",
      short: "Hip-hop, classical & performance confidence.",
      image: "/images/dance.jpg",
      nextSteps: [
        "Short term: rhythm & basic moves",
        "Medium term: stage performance & competitions",
        "Career track: choreographer, performer, dance teacher"
      ]
    },
    {
      id: "robotics",
      title: "Robotics",
      ageRange: "6–16",
      short: "Hands-on coding & competitions.",
      image: "/images/robotics.jpg",
      nextSteps: [
        "Short term: build simple bots",
        "Medium term: join school robotics contests",
        "Career track: engineering, AI/ML, or hardware design"
      ]
    },
    {
      id: "chess",
      title: "Chess",
      ageRange: "5–16",
      short: "Strategy, tactics & tournaments.",
      image: "/images/chess.jpg",
      nextSteps: [
        "Short term: tactics & openings",
        "Medium term: FIDE-rated tournaments",
        "Career track: professional player, coach, author"
      ]
    }
  ];

  const activityIcons = {
    swimming: "🏊‍♀️",
    cricket: "🏏",
    dance: "💃",
    robotics: "🤖",
    chess: "♟️"
  };

  const activityColors: Record<string, "blue" | "green" | "purple" | "orange" | "red"> = {
    swimming: "blue",
    cricket: "green",
    dance: "purple",
    robotics: "orange",
    chess: "red"
  };

  return (
    <section id="activities" className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950 dark:via-pink-950 dark:to-blue-950">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse-playful"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-blue-400/20 rounded-full blur-3xl animate-float-gentle"></div>
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-responsive section-padding relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-8 mb-16">
          <Badge variant="info">
            🎯 Explore Activities
          </Badge>

          <h2 className="text-fluid-4xl font-bold text-foreground leading-tight">
            Find Your Child&apos;s{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Perfect Activity
            </span>
          </h2>

          <p className="text-fluid-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From beginner fun to professional pathways — discover activities that grow with your child&apos;s interests and ambitions.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {activities.map((activity, index) => (
            <div key={activity.id} className="relative">
              <ActivityProgressCard
                title={activity.title}
                ageRange={activity.ageRange}
                description={activity.short}
                icon={activityIcons[activity.id as keyof typeof activityIcons]}
                color={activityColors[activity.id]}
                nextSteps={activity.nextSteps}
                onLearnMore={() => console.log(`Learn more about ${activity.title}`)}
              />

              {/* Floating Elements */}
              {index === 0 && (
                <FloatingIcon
                  emoji="⭐"
                  size="sm"
                  color="yellow"
                  animation="pulse"
                  position="absolute -top-3 -left-3"
                />
              )}
              
              {index === 2 && (
                <FloatingIcon
                  emoji="🎉"
                  size="sm"
                  color="pink"
                  animation="bounce"
                  position="absolute -top-3 -right-3"
                />
              )}
              
              {index === 4 && (
                <FloatingIcon
                  emoji="🏆"
                  size="sm"
                  color="orange"
                  animation="float"
                  position="absolute -bottom-3 -right-3"
                />
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <ConsultationCTA 
          onButtonClick={() => console.log('Book consultation clicked')}
        />
      </div>
    </section>
  );
};

export default ActivitiesSection;
