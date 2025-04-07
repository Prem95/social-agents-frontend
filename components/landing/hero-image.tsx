"use client";

import { motion } from "framer-motion";

export function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
    >
      {/* Glass container */}
      <div className="absolute inset-0 bg-white/15 backdrop-blur-[10px] rounded-2xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
        {/* Border gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-50" />
        
        {/* Image */}
        <div className="relative h-full w-full overflow-hidden rounded-2xl p-2">
          <img
            src="https://sdmntprsouthcentralus.oaiusercontent.com/files/00000000-c8b4-51f7-9eb0-ea009c62ac8d/raw?se=2025-04-06T16%3A14%3A07Z&sp=r&sv=2024-08-04&sr=b&scid=1ae6fe04-f098-53aa-8b98-71af685a3964&skoid=0abefe37-d2bd-4fcb-bc88-32bccbef6f7d&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-06T14%3A21%3A34Z&ske=2025-04-07T14%3A21%3A34Z&sks=b&skv=2024-08-04&sig=N7jv0lsveggv3Ca09qztz0Ev2xGRaPmWxDVi7DMPJ2Q%3D"
            alt="AI Marketing Assistant"
            className="h-full w-full object-contain rounded-xl"
          />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -left-4 top-1/2 h-32 w-32 -translate-y-1/2 bg-primary/20 blur-2xl" />
      <div className="absolute -right-4 top-1/2 h-32 w-32 -translate-y-1/2 bg-secondary/20 blur-2xl" />

      {/* Floating elements */}
      <motion.div
        className="absolute top-4 right-8 bg-white/90 dark:bg-white/10 backdrop-blur-sm rounded-lg p-3 shadow-lg"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-medium">AI Agent Active</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-4 left-8 bg-white/90 dark:bg-white/10 backdrop-blur-sm rounded-lg p-3 shadow-lg"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-sm font-medium">Processing Analytics</span>
        </div>
      </motion.div>
    </motion.div>
  );
}