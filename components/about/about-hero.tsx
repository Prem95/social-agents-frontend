"use client";

import { motion } from "framer-motion";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Revolutionizing Social Media Management
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          We're building the future of AI-powered social media automation,
          helping businesses and creators maintain authentic engagement
          at scale.
        </p>
      </motion.div>
      
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 ml-[-38rem] h-[25rem] w-[81.25rem] dark:[mask-image:linear-gradient(white,transparent)]">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/20 opacity-100" />
        </div>
      </div>
    </section>
  );
}