"use client";

import { useState } from "react";
import { PricingToggle } from "./pricing-toggle";
import { PricingCard } from "./pricing-card";

const plans = [
  {
    name: "Basic",
    description: "Perfect for individuals and small creators starting their social media journey",
    tooltip: "Ideal for those looking to establish and grow their social media presence",
    price: {
      monthly: 29,
      yearly: 279,
    },
    features: [
      { name: "Single AI Agent Management", category: "AI Features", included: true },
      { name: "Automated Content Creation", category: "AI Features", included: true },
      { name: "Performance Analytics Dashboard", category: "Analytics", included: true, description: "Track engagement metrics and growth analytics" },
      { name: "Standard Support Access", category: "Support", included: true },
      { name: "Community Resources", category: "Support", included: true },
    ],
  },
  {
    name: "Pro",
    description: "Comprehensive solution for businesses seeking advanced automation and growth",
    tooltip: "Designed for growing businesses and professional content creators",
    price: {
      monthly: 79,
      yearly: 759,
    },
    features: [
      { name: "Multiple AI Agent Orchestration", category: "AI Features", included: true },
      { name: "Enhanced Content Generation", category: "AI Features", included: true },
      { name: "Personalized AI Behavior Training", category: "AI Features", included: true, description: "Customize AI responses to match your brand voice" },
      { name: "Advanced Analytics Suite", category: "Analytics", included: true },
      { name: "Custom Performance Reports", category: "Analytics", included: true },
      { name: "Priority Technical Support", category: "Support", included: true },
      { name: "Developer API Integration", category: "Integrations", included: true },
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Tailored solutions for large-scale organizations with complex requirements",
    tooltip: "Built for enterprises requiring scalable, customized automation solutions",
    price: {
      monthly: 199,
      yearly: 1919,
    },
    features: [
      { name: "Unlimited AI Agent Deployment", category: "AI Features", included: true },
      { name: "Custom AI Implementation", category: "AI Features", included: true },
      { name: "White-label Solution", category: "Integrations", included: true },
      { name: "Custom Integration Development", category: "Integrations", included: true },
      { name: "24/7 Dedicated Support", category: "Support", included: true },
      { name: "Enterprise SLA", category: "Support", included: true },
    ],
  },
];

export function PricingTiers() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-md">
        <PricingToggle onPeriodChange={setYearly} />
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} yearly={yearly} />
        ))}
      </div>
    </div>
  );
}