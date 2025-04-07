"use client";

import { motion } from "framer-motion";
import { Calendar, Activity, Bot, Clock, LineChart, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    title: "Automated Content Management",
    description: "Plan and schedule your content weeks in advance with our intelligent posting system.",
    icon: Calendar,
    details: [
      "Smart content scheduling",
      "Optimal posting times",
      "Content calendar view",
    ],
    visual: "https://sdmntprsouthcentralus.oaiusercontent.com/files/00000000-d740-51f7-883f-cf06be62b98e/raw?se=2025-04-06T16%3A23%3A14Z&sp=r&sv=2024-08-04&sr=b&scid=9164ccdb-19dd-5d02-aa56-045dffa9a21a&skoid=0abefe37-d2bd-4fcb-bc88-32bccbef6f7d&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-05T20%3A49%3A42Z&ske=2025-04-06T20%3A49%3A42Z&sks=b&skv=2024-08-04&sig=%2B8k8LO%2B0h8MVL7TtVkEZMYOrGSE0OfhKPREwpv5uZzg%3D",
  },
  {
    title: "Round-the-Clock Monitoring",
    description: "Keep track of your social media performance with real-time analytics and insights.",
    icon: Activity,
    details: [
      "Real-time engagement tracking",
      "Performance analytics",
      "Audience insights",
    ],
    visual: "https://sdmntprsouthcentralus.oaiusercontent.com/files/00000000-bbd4-51f7-adc5-676f20af2e9e/raw?se=2025-04-06T16%3A27%3A23Z&sp=r&sv=2024-08-04&sr=b&scid=3d15953b-3c9a-5d08-9f14-5968241a94f8&skoid=0abefe37-d2bd-4fcb-bc88-32bccbef6f7d&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-06T13%3A12%3A40Z&ske=2025-04-07T13%3A12%3A40Z&sks=b&skv=2024-08-04&sig=piibbLsGWwldSUWPyOmEeXupTZeJ%2BlQbQs3SLHbu8Jo%3D",
  },
  {
    title: "AI-Powered Response System",
    description: "Engage with your audience using customizable AI personalities that match your brand voice.",
    icon: Bot,
    details: [
      "Custom AI personalities",
      "Natural language responses",
      "Brand voice matching",
    ],
    visual: "https://sdmntprsouthcentralus.oaiusercontent.com/files/00000000-bbd4-51f7-adc5-676f20af2e9e/raw?se=2025-04-06T16%3A27%3A23Z&sp=r&sv=2024-08-04&sr=b&scid=3d15953b-3c9a-5d08-9f14-5968241a94f8&skoid=0abefe37-d2bd-4fcb-bc88-32bccbef6f7d&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-04-06T13%3A12%3A40Z&ske=2025-04-07T13%3A12%3A40Z&sks=b&skv=2024-08-04&sig=piibbLsGWwldSUWPyOmEeXupTZeJ%2BlQbQs3SLHbu8Jo%3D",
  },
];

const subFeatures = [
  {
    icon: Clock,
    title: "24/7 Operation",
    description: "Never miss an engagement opportunity with always-on monitoring",
  },
  {
    icon: LineChart,
    title: "Growth Analytics",
    description: "Track your performance with detailed metrics and insights",
  },
  {
    icon: MessageSquare,
    title: "Smart Responses",
    description: "Engage naturally with AI-powered conversation handling",
  },
];

export function FeaturesSection() {
  return (
    <section className="container space-y-24 py-24">
      {/* Main Features */}
      <div className="space-y-24">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className={`flex flex-col gap-12 items-center md:flex-row ${
              i % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Text Content */}
            <div className="flex-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center rounded-xl bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                
                <h3 className="text-3xl font-bold tracking-tight lg:text-4xl">
                  {feature.title}
                </h3>
                
                <p className="text-lg text-muted-foreground md:text-xl">
                  {feature.description}
                </p>

                <ul className="space-y-4 text-base md:text-lg">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-center space-x-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent" />
                <img
                  src={feature.visual}
                  alt={feature.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Sub Features Grid */}
      <div className="grid gap-8 md:grid-cols-3">
        {subFeatures.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="group relative overflow-hidden p-8 transition-all hover:shadow-lg">
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3 transition-transform duration-500 group-hover:scale-110">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              
              <h4 className="mb-3 text-xl font-bold">{feature.title}</h4>
              <p className="text-base text-muted-foreground">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}