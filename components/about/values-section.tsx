"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Heart, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";

const values = [
  {
    icon: Shield,
    title: "Trust & Security",
    description: "We prioritize the security of your data and social media accounts.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Constantly pushing the boundaries of AI technology.",
  },
  {
    icon: Heart,
    title: "User-Focused",
    description: "Every feature is designed with our users in mind.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your data privacy is our top priority.",
  },
];

export function ValuesSection() {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Our Values</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          The principles that guide everything we do
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {values.map((value, i) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-center space-x-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="mt-2 text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}