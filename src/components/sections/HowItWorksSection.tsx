"use client";

import { HowItWorksStep } from '../common/HowItWorksStep';
import { SectionHeader } from '../common/SectionHeader';
import { FloatingBackground } from '../common/FloatingBackground';
import { SectionWrapper } from '../common/SectionWrapper';
import { Button } from '../ui/button';

const steps = [
  {
    stepNumber: 1,
    title: 'Pick an Activity & Plan',
    description: 'Browse our activities and choose the perfect plan that matches your child&apos;s interests and your budget.',
    icon: '🎯',
    variant: 'blue' as const,
  },
  {
    stepNumber: 2,
    title: 'Secure Checkout',
    description: 'Complete your payment securely with Razorpay. We&apos;ll collect your email and WhatsApp for updates.',
    icon: '💳',
    variant: 'green' as const,
  },
  {
    stepNumber: 3,
    title: 'Get Confirmation',
    description: 'Receive detailed confirmation via email and WhatsApp within 24 hours with all session details.',
    icon: '✅',
    variant: 'purple' as const,
  },
];

const floatingElements = [
  { emoji: '⚡', color: 'yellow' as const, position: 'top-20 left-[8%]' },
  { emoji: '🚀', color: 'blue' as const, position: 'top-32 right-[12%]' },
  { emoji: '🎉', color: 'purple' as const, position: 'bottom-32 left-[15%]' },
  { emoji: '💫', color: 'pink' as const, position: 'bottom-20 right-[8%]' },
];

export function HowItWorksSection() {
  return (
    <SectionWrapper id="how-it-works" backgroundGradient="from-gray-50 via-white to-blue-50">
      <FloatingBackground elements={floatingElements} />
      
      <SectionHeader
        badge="Simple Process"
        badgeClassName="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2"
        title="How It"
        titleHighlight="Works"
        titleHighlightGradient="from-purple-600 to-blue-600"
        description="Getting started is easy! Follow these simple steps to begin your child's exciting journey of growth and discovery."
      />

        {/* Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {steps.map((step, index) => (
            <HowItWorksStep
              key={step.stepNumber}
              stepNumber={step.stepNumber}
              title={step.title}
              description={step.description}
              icon={step.icon}
              variant={step.variant}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of families who have already started their children&apos;s growth journey with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
                Browse Activities
              </Button>
              <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50 font-semibold px-8 py-3 rounded-lg transition-all duration-300">
                Contact Support
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="text-green-500">🔒</div>
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-blue-500">📱</div>
              <span>Instant Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-purple-500">⏰</div>
              <span>24hr Confirmation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-orange-500">🎯</div>
              <span>Expert Coaches</span>
            </div>
          </div>
        </div>
    </SectionWrapper>
  );
}
