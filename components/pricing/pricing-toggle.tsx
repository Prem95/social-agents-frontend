"use client";

import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface PricingToggleProps {
  onPeriodChange: (yearly: boolean) => void;
}

export function PricingToggle({ onPeriodChange }: PricingToggleProps) {
  return (
    <div className="sticky top-4 z-10 mx-auto flex items-center justify-center space-x-4 rounded-full border bg-background/95 p-2 backdrop-blur">
      <Label className="cursor-pointer">Monthly</Label>
      <Switch
        onCheckedChange={onPeriodChange}
        className="data-[state=checked]:bg-primary"
      />
      <div className="flex items-center space-x-2">
        <Label className="cursor-pointer">Yearly</Label>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-full bg-gradient-to-r from-[#FFD700] to-[#FFA500] px-2 py-0.5"
        >
          <span className="text-xs font-medium text-primary-foreground">
            Save 20%
          </span>
        </motion.div>
      </div>
    </div>
  );
}