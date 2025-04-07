"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Cloud, Shield } from "lucide-react";

const stats = [
  { icon: Users, label: "Active Users", value: 50000, suffix: "+" },
  { icon: Cloud, label: "Integrations", value: 100, suffix: "+" },
  { icon: Shield, label: "Security Score", value: 99.9, suffix: "%" },
];

function CountUp({ target, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setCount(Math.floor(target * percentage));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return <>{count.toLocaleString()}{suffix}</>;
}

export function StatsCounter() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="flex flex-col items-center space-y-2 rounded-lg border bg-background/60 p-6 backdrop-blur"
          >
            <Icon className="h-8 w-8 text-primary" />
            <div className="text-2xl font-bold">
              <CountUp target={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        );
      })}
    </div>
  );
}