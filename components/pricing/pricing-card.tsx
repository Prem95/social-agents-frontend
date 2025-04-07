"use client";

import { motion } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface Feature {
  name: string;
  description?: string;
  category: "AI Features" | "Analytics" | "Integrations" | "Support";
  included: boolean;
}

interface PricingCardProps {
  plan: {
    name: string;
    description: string;
    tooltip: string;
    price: {
      monthly: number;
      yearly: number;
    };
    features: Feature[];
    popular?: boolean;
  };
  yearly: boolean;
}

export function PricingCard({ plan, yearly }: PricingCardProps) {
  const price = yearly ? plan.price.yearly : plan.price.monthly;
  const monthlyEquivalent = yearly ? Math.round(plan.price.yearly / 12) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative",
        plan.popular && "scale-103"
      )}
    >
      <Card className={cn(
        "relative overflow-hidden transition-all duration-200 hover:translate-y-[-2px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)]",
        plan.popular && "border-4 border-primary shadow-[0_0_20px_rgba(var(--primary),0.2)]"
      )}>
        {plan.popular && (
          <div className="absolute -top-px left-0 right-0">
            <div className="mx-auto w-32 rounded-b-lg bg-gradient-to-r from-[#FFD700] to-[#FFA500] py-1 text-center">
              <span className="text-xs font-medium text-primary-foreground">
                Most Popular
              </span>
            </div>
          </div>
        )}

        <div className="space-y-6 p-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <h3 className="font-heading text-2xl">{plan.name}</h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs text-sm">{plan.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-sm text-muted-foreground">{plan.description}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold">${price}</span>
              <span className="text-sm text-muted-foreground">
                /{yearly ? "year" : "month"}
              </span>
            </div>
            {yearly && monthlyEquivalent && (
              <p className="text-sm text-muted-foreground">
                ${monthlyEquivalent}/month when billed yearly
              </p>
            )}
          </div>

          <button className="w-full rounded-lg bg-gradient-to-r from-green-400 to-green-600 px-4 py-2 font-medium text-white transition-all hover:from-green-500 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
            Get Started
          </button>
          <p className="text-center text-xs text-muted-foreground">
            No credit card required
          </p>

          <div className="space-y-4 pt-4">
            {(["AI Features", "Analytics", "Integrations", "Support"] as const).map((category) => {
              const categoryFeatures = plan.features.filter(f => f.category === category);
              if (categoryFeatures.length === 0) return null;

              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{category}</span>
                  </div>
                  {categoryFeatures.map((feature) => (
                    <div key={feature.name} className="flex items-center">
                      <Check className="mr-2 h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature.name}</span>
                      {feature.description && (
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="ml-1 h-4 w-4 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs text-sm">{feature.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}