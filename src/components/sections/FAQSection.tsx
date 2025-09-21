"use client";

import React, { useState } from "react";
import { SectionWrapper } from "../common/SectionWrapper";
import { SectionHeader } from "../common/SectionHeader";
import { FloatingBackground } from "../common/FloatingBackground";
import { AccordionCard } from "../common/AccordionCard";
import { CalloutCard } from "../common/CalloutCard";
import { MessageCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What's included in the fee?",
    answer: "Expert coaching, small-group sessions, and progress tracking. Kits & gear are extra."
  },
  {
    question: "How do I cancel or get a refund?",
    answer: "Contact us within 48 hours of booking. Refunds are handled manually via Razorpay dashboard."
  },
  {
    question: "Will my child get a certificate?",
    answer: "Yes, certificates and badges are awarded after level completion."
  }
];


export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <SectionWrapper
      id="faq"
      backgroundGradient="from-blue-50 via-white to-indigo-50"
      padding="py-16 md:py-24"
    >
      <FloatingBackground 
        elements={[
          { emoji: '❓', color: 'blue', position: 'top-10 left-10' },
          { emoji: '💡', color: 'yellow', position: 'top-20 right-20' },
          { emoji: '🎯', color: 'green', position: 'bottom-32 left-1/4' },
          { emoji: '✨', color: 'purple', position: 'bottom-20 right-1/3' },
          { emoji: '❓', color: 'cyan', position: 'top-1/3 right-10' },
          { emoji: '💡', color: 'pink', position: 'bottom-1/4 left-10' },
          { emoji: '🎯', color: 'orange', position: 'top-2/3 left-1/3' },
          { emoji: '✨', color: 'red', position: 'bottom-10 right-10' }
        ]}
      />
      
      <SectionHeader
        badge="FAQ"
        badgeClassName="bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
        title="Frequently Asked"
        titleHighlight="Questions"
        titleHighlightGradient="from-blue-600 to-indigo-600"
        description="Got questions? We've got answers! Here are the most common questions parents ask about PlayPath."
      />

      <div className="max-w-4xl mx-auto space-y-4">
        {faqData.map((faq, index) => (
          <AccordionCard
            key={index}
            title={faq.question}
            content={faq.answer}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
            variant="blue"
            iconColor="text-blue-600"
          />
        ))}
      </div>

      {/* Additional Help CTA */}
      <div className="mt-16 text-center">
        <div className="max-w-2xl mx-auto">
          <CalloutCard
            icon={<MessageCircle className="w-8 h-8 text-white" />}
            title="Still have questions?"
            description="We&apos;re here to help! Reach out to us and we&apos;ll get back to you within 24 hours."
            buttonText="Contact Support"
            buttonGradient="from-purple-600 to-pink-600"
            variant="purple"
            layout="vertical"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
