"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Microsoft", logo: "https://images.unsplash.com/photo-1583321500900-82807e458f3c?w=128&h=128&fit=crop" },
  { name: "Google", logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=128&h=128&fit=crop" },
  { name: "Amazon", logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=128&h=128&fit=crop" },
];

export function TrustBadges() {
  return (
    <div className="flex items-center justify-center gap-8 py-8">
      {partners.map((partner, i) => (
        <motion.div
          key={partner.name}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          className="flex items-center space-x-2"
        >
          <div className="h-8 w-8 overflow-hidden rounded-full">
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-sm text-muted-foreground">{partner.name}</span>
        </motion.div>
      ))}
    </div>
  );
}