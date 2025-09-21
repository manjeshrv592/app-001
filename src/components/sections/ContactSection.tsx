"use client";

import React from "react";
import { SectionWrapper } from "../common/SectionWrapper";
import { SectionHeader } from "../common/SectionHeader";
import { FloatingBackground } from "../common/FloatingBackground";
import { InfoCard } from "../common/InfoCard";
import { CalloutCard } from "../common/CalloutCard";
import { StatusIndicator } from "../common/StatusIndicator";
import GlassmorphismCard from "../common/GlassmorphismCard";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";


export function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      backgroundGradient="from-green-50 via-white to-blue-50"
      padding="py-16 md:py-24"
    >
      <FloatingBackground 
        elements={[
          { emoji: '📱', color: 'green', position: 'top-10 left-10' },
          { emoji: '💬', color: 'blue', position: 'top-20 right-20' },
          { emoji: '📧', color: 'purple', position: 'bottom-32 left-1/4' },
          { emoji: '🌟', color: 'yellow', position: 'bottom-20 right-1/3' },
          { emoji: '💫', color: 'pink', position: 'top-1/3 right-10' },
          { emoji: '📱', color: 'cyan', position: 'bottom-1/4 left-10' },
          { emoji: '💬', color: 'orange', position: 'top-2/3 left-1/3' },
          { emoji: '📧', color: 'red', position: 'bottom-10 right-10' },
          { emoji: '🌟', color: 'green', position: 'top-1/2 left-1/2' },
          { emoji: '💫', color: 'blue', position: 'bottom-1/3 right-1/4' }
        ]}
      />
      
      <SectionHeader
        badge="Get in Touch"
        badgeClassName="bg-gradient-to-r from-green-600 to-blue-600 text-white"
        title="Ready to Start Your Child&apos;s"
        titleHighlight="Amazing Journey?"
        titleHighlightGradient="from-green-600 to-blue-600"
        description="Got questions? We&apos;re a WhatsApp message away. Our team is here to help you find the perfect activity for your child."
      />

      <div className="max-w-6xl mx-auto">
        {/* Main Callout */}
        <div className="mb-16">
          <CalloutCard
            icon={<MessageCircle className="w-8 h-8 text-white" />}
            title="Got questions? We&apos;re a WhatsApp message away."
            description="Quick responses, personalized guidance, and friendly support."
            buttonText="Chat with Us"
            buttonGradient="from-green-600 to-blue-600"
            variant="green"
            layout="horizontal"
          />
        </div>

        {/* Contact Details Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Email */}
          <InfoCard
            icon={<Mail className="w-5 h-5" />}
            label="Email Us"
            value="hello@playpath.com"
            href="mailto:hello@playpath.com"
            gradient="from-blue-600 to-indigo-600"
            variant="blue"
            external={true}
          />

          {/* Phone */}
          <InfoCard
            icon={<Phone className="w-5 h-5" />}
            label="Call Us"
            value="+91 98765 43210"
            href="tel:+919876543210"
            gradient="from-green-600 to-emerald-600"
            variant="green"
          />

          {/* Location */}
          <InfoCard
            icon={<MapPin className="w-5 h-5" />}
            label="Visit Us"
            value="Bengaluru, India"
            gradient="from-purple-600 to-pink-600"
            variant="purple"
            className="md:col-span-2 lg:col-span-1"
          />
        </div>

        {/* Response Time Promise */}
        <div className="mt-16">
          <GlassmorphismCard variant="orange" size="lg" className="text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <StatusIndicator
                status="online"
                text="We&apos;re online now!"
              />
              <div className="text-gray-600">
                <span className="font-medium">Average response time:</span> Under 2 hours
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>🕒</span>
                <span>Mon-Sat: 9 AM - 8 PM IST</span>
              </div>
            </div>
          </GlassmorphismCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
