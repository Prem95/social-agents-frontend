"use client";

import { motion } from "framer-motion";

export function TrustedCompanies() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      <p className="text-sm text-muted-foreground">
        Trusted by innovative companies
      </p>
      <div className="flex flex-wrap items-center gap-8">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/512px-Microsoft_logo_%282012%29.svg.png"
          alt="Microsoft"
          className="h-6 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/512px-Google_2015_logo.svg.png"
          alt="Google"
          className="h-6 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/512px-Amazon_logo.svg.png"
          alt="Amazon"
          className="h-6 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Adobe_Corporate_horizontal_Red.svg/512px-Adobe_Corporate_horizontal_Red.svg.png"
          alt="Adobe"
          className="h-6 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
        />
      </div>
    </motion.div>
  );
}