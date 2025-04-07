"use client";

import { motion } from "framer-motion";
import { Users, MessageSquare, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const stats = [
  {
    icon: Users,
    label: "Active Users",
    value: "50,000+",
    description: "Growing community of social media managers",
  },
  {
    icon: MessageSquare,
    label: "Messages Processed",
    value: "1M+",
    description: "AI-powered responses generated",
  },
  {
    icon: Award,
    label: "Customer Satisfaction",
    value: "98%",
    description: "Based on user feedback",
  },
];

export function StatsSection() {
  return (
    <section className="py-16">
      <div className="grid gap-8 md:grid-cols-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="relative overflow-hidden p-6">
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              <stat.icon className="h-8 w-8 text-primary" />
              <div className="mt-4 space-y-2">
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-lg font-medium">{stat.label}</div>
                <p className="text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}