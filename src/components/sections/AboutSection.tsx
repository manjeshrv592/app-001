import React from "react";
import { SectionWrapper } from "../common/SectionWrapper";
import { SectionHeader } from "../common/SectionHeader";
import { FloatingBackground } from "../common/FloatingBackground";
import FloatingIcon from "@/components/common/FloatingIcon";
import GlassmorphismCard from "@/components/common/GlassmorphismCard";
import JourneyStep from "@/components/common/JourneyStep";
import FeatureCard from "@/components/common/FeatureCard";
import StatsSection from "@/components/common/StatsSection";

const floatingElements = [
  { emoji: '🎨', color: 'green' as const, position: 'top-10 left-10' },
  { emoji: '🏋️‍♀️', color: 'blue' as const, position: 'top-20 right-20' },
  { emoji: '🚀', color: 'purple' as const, position: 'bottom-32 left-1/4' },
  { emoji: '🌟', color: 'yellow' as const, position: 'bottom-20 right-1/3' },
  { emoji: '🎯', color: 'orange' as const, position: 'top-1/3 right-10' },
  { emoji: '📈', color: 'pink' as const, position: 'bottom-1/4 left-10' }
];

const AboutSection: React.FC = () => {
  return (
    <SectionWrapper
      id="about"
      backgroundGradient="from-green-50 via-blue-50 to-purple-50"
      padding="py-16 md:py-24"
    >
      <FloatingBackground elements={floatingElements} />
      
      <SectionHeader
        badge="🌱 Our Mission"
        badgeClassName="bg-gradient-to-r from-green-600 to-blue-600 text-white"
        title="Why"
        titleHighlight="PlayPath?"
        titleHighlightGradient="from-green-600 via-blue-600 to-purple-600"
        description="We turn activities into stepping stones for your child's future. Every class builds confidence, skills, and opens doors to amazing possibilities!"
      />

        {/* Interactive Journey Visualization */}
        <div className="relative mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <JourneyStep
              mainIcon="🎨"
              badgeIcon="✨"
              title="Start as Hobby"
              description="Fun introduction to new activities"
              color="green"
              animation="none"
              badgeAnimation="pulse"
            />
            
            <JourneyStep
              mainIcon="🏋️‍♀️"
              badgeIcon="📈"
              title="Build Skills"
              description="Structured learning with expert guidance"
              color="blue"
              animation="float"
              badgeAnimation="none"
            />
            
            <JourneyStep
              mainIcon="🚀"
              badgeIcon="🌟"
              title="Future Ready"
              description="Career opportunities & life skills"
              color="purple"
              animation="pulse"
              badgeAnimation="pulse"
            />
          </div>
        </div>

        {/* Interactive Content Cards */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Mission Statement with Visual Elements */}
          <div className="relative">
            <GlassmorphismCard variant="green" size="xl">
              {/* Floating Activity Icons */}
              <div className="absolute -top-6 -right-6 grid grid-cols-2 gap-2">
                <FloatingIcon emoji="🏊‍♀️" size="md" color="blue" animation="bounce" />
                <FloatingIcon emoji="🏏" size="md" color="green" animation="float" />
                <FloatingIcon emoji="💃" size="md" color="purple" animation="pulse" />
                <FloatingIcon emoji="🤖" size="md" color="orange" animation="bounce" />
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <FloatingIcon emoji="🎯" size="lg" color="green" className="shadow-lg" />
                  <h3 className="text-fluid-2xl font-bold text-green-700 dark:text-green-300">
                    Beyond Hobbies
                  </h3>
                </div>
                
                <p className="text-fluid-lg text-muted-foreground leading-relaxed">
                  We turn activities into{" "}
                  <span className="font-bold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                    stepping stones
                  </span>{" "}
                  for your child&apos;s future. Every class builds confidence, skills, and opens doors to amazing possibilities!
                </p>

                {/* Progress Indicators */}
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex-1 bg-gradient-to-r from-green-200 to-green-400 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 w-4/5 animate-pulse"></div>
                  </div>
                  <span className="text-fluid-sm font-semibold text-green-600 dark:text-green-400">
                    Growth Guaranteed!
                  </span>
                </div>
              </div>
            </GlassmorphismCard>
          </div>

          {/* Right: Program Features with Interactive Elements */}
          <div className="space-y-6">
            <FeatureCard
              icon="🏆"
              title="Expert Coaching"
              description="Professional instructors who know how to make learning fun and effective"
              color="blue"
              layout="horizontal"
              iconAnimation="none"
            />

            <FeatureCard
              icon="📊"
              title="Clear Progress Path"
              description="Track achievements and see exactly what comes next in your child's journey"
              color="purple"
              layout="horizontal"
              iconAnimation="pulse"
            />

            <FeatureCard
              icon="🚀"
              title="Future Opportunities"
              description="From local competitions to career pathways - we show the possibilities ahead"
              color="orange"
              layout="horizontal"
              iconAnimation="float"
            />
          </div>
        </div>

        {/* Interactive Stats Section */}
        <StatsSection
          title="Join Thousands of Happy Families! 🎉"
          stats={[
            { value: "1000+", label: "Happy Kids" },
            { value: "50+", label: "Expert Coaches" },
            { value: "15+", label: "Activities" },
            { value: "98%", label: "Success Rate" }
          ]}
          backgroundPattern={true}
        />
    </SectionWrapper>
  );
};

export default AboutSection;
