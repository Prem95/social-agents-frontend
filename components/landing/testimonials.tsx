"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "TweetAI transformed our social media strategy. The AI-powered automation is a game-changer.",
    author: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechCorp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop",
  },
  {
    quote: "The engagement rates we've seen since using TweetAI are incredible. Highly recommended!",
    author: "Michael Chen",
    role: "Social Media Manager",
    company: "GrowthLabs",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop",
  },
  {
    quote: "Finally, an AI tool that understands our brand voice and delivers consistent results.",
    author: "Emma Davis",
    role: "Content Strategist",
    company: "CreativeHub",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop",
  },
];

export function Testimonials() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {testimonials.map((testimonial, i) => (
        <motion.div
          key={testimonial.author}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.2 }}
          className="relative rounded-lg border bg-background/60 p-6 backdrop-blur"
        >
          <Quote className="absolute -top-3 -left-3 h-6 w-6 text-primary" />
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{testimonial.quote}</p>
            <div className="flex items-center space-x-3">
              <img
                src={testimonial.image}
                alt={testimonial.author}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-medium">{testimonial.author}</div>
                <div className="text-xs text-muted-foreground">
                  {testimonial.role} at {testimonial.company}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}