"use client";

import { PricingCard } from '../common/PricingCard';
import { SectionHeader } from '../common/SectionHeader';
import { FloatingBackground } from '../common/FloatingBackground';
import { SectionWrapper } from '../common/SectionWrapper';

const pricingPlans = [
  {
    title: 'Trial',
    price: '₹999',
    duration: '4 sessions',
    features: [
      '4 trial sessions',
      'Activity assessment',
      'Basic progress tracking',
      'Parent consultation',
      'Certificate of participation'
    ],
    variant: 'trial' as const,
  },
  {
    title: 'Starter',
    price: '₹3,499',
    duration: 'month',
    features: [
      '8 sessions per month',
      'Personalized coaching',
      'Progress reports',
      'Parent-coach meetings',
      'Activity materials included',
      'Online progress dashboard'
    ],
    variant: 'starter' as const,
  },
  {
    title: 'Growth',
    price: '₹9,499',
    duration: '3 months',
    originalPrice: '₹10,497',
    savings: 'Save 10%',
    isPopular: true,
    features: [
      '24 sessions (3 months)',
      'Advanced skill development',
      'Monthly assessments',
      'Bi-weekly parent meetings',
      'Premium materials',
      'Performance analytics',
      'Competition preparation'
    ],
    variant: 'growth' as const,
  },
  {
    title: 'Pro',
    price: '₹17,999',
    duration: '6 months',
    originalPrice: '₹20,994',
    savings: 'Save 14%',
    features: [
      '48 sessions (6 months)',
      'Expert-level coaching',
      'Weekly assessments',
      'Weekly parent consultations',
      'Premium equipment access',
      'Advanced analytics',
      'Competition participation',
      'Career pathway guidance'
    ],
    variant: 'pro' as const,
  },
];

const floatingElements = [
  { emoji: '🏊‍♀️', color: 'blue' as const, position: 'top-20 left-[10%]' },
  { emoji: '🏏', color: 'green' as const, position: 'top-32 right-[15%]' },
  { emoji: '💃', color: 'purple' as const, position: 'bottom-32 left-[20%]' },
  { emoji: '🤖', color: 'orange' as const, position: 'bottom-20 right-[10%]' },
  { emoji: '♟️', color: 'cyan' as const, position: 'top-1/2 left-[5%]' },
];

export function PricingSection() {
  return (
    <SectionWrapper id="pricing" backgroundGradient="from-blue-50 via-white to-purple-50">
      <FloatingBackground elements={floatingElements} />
      
      <SectionHeader
        badge="Flexible Plans"
        badgeClassName="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2"
        title="Choose Your Child's"
        titleHighlight="Growth Journey"
        description="Every child learns at their own pace. Our flexible pricing plans are designed to support your child's unique journey, from curious beginner to passionate expert."
      />

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.title}
              title={plan.title}
              price={plan.price}
              duration={plan.duration}
              originalPrice={plan.originalPrice}
              savings={plan.savings}
              features={plan.features}
              isPopular={plan.isPopular}
              variant={plan.variant}
              onSelect={() => {
                // Handle plan selection
                console.log(`Selected ${plan.title} plan`);
              }}
            />
          ))}
        </div>

        {/* Additional Information */}
        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                What&apos;s Included in Every Plan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-3xl">🎯</div>
                <h4 className="font-semibold text-gray-800">Personalized Approach</h4>
                <p className="text-sm text-gray-600">Tailored coaching based on your child&apos;s interests and abilities</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl">📊</div>
                <h4 className="font-semibold text-gray-800">Progress Tracking</h4>
                <p className="text-sm text-gray-600">Regular assessments and detailed progress reports</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl">👨‍👩‍👧‍👦</div>
                <h4 className="font-semibold text-gray-800">Parent Involvement</h4>
                <p className="text-sm text-gray-600">Regular consultations and updates on your child&apos;s journey</p>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">💡 Not sure which plan is right?</span> Start with our Trial package 
                to discover your child&apos;s interests, then upgrade to continue their growth journey.
              </p>
            </div>
          </div>
        </div>
    </SectionWrapper>
  );
}
