"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Cloud, Shield } from "lucide-react";

interface MetricProps {
  value: string;
  endValue: number;
  label: string;
  description: string;
  icon: typeof Users;
  color: string;
  delay: number;
}

function MetricCard({ value, endValue, label, description, icon: Icon, color, delay }: MetricProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 20, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-2xl glass-morphism"
    >
      <div className="relative z-10 p-8">
        {/* Icon */}
        <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20 backdrop-blur-sm">
          <Icon className="h-8 w-8 text-primary" />
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div>
            <motion.h3 
              className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: delay + 0.2 }}
            >
              {value}
            </motion.h3>
            <p className="mt-2 text-lg font-medium">
              {label}
            </p>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className={`absolute inset-0 bg-gradient-to-br ${color}`} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/10" />
    </motion.div>
  );
}

const metrics = [
  {
    icon: Users,
    value: "50,000+",
    endValue: 50000,
    label: "Active Users",
    description: "Trusted by marketers worldwide, powering social media growth at scale",
    color: "from-primary/10 via-secondary/5 to-transparent"
  },
  {
    icon: Cloud,
    value: "100+",
    endValue: 100,
    label: "Integrations",
    description: "Seamlessly connect with your favorite tools and platforms",
    color: "from-secondary/10 via-primary/5 to-transparent"
  },
  {
    icon: Shield,
    value: "99%",
    endValue: 99,
    label: "Security Score",
    description: "Enterprise-grade protection ensuring your data remains secure",
    color: "from-primary/10 via-secondary/5 to-transparent"
  }
];

export function MetricsGrid() {
  return (
    <section className="container py-24">
      <div className="grid gap-8 md:grid-cols-3">
        {metrics.map((metric, i) => (
          <MetricCard
            key={metric.label}
            {...metric}
            delay={i * 0.2}
          />
        ))}
      </div>
    </section>
  );
}