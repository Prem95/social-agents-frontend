import * as z from "zod";

export const agentFormSchema = z.object({
  name: z.string()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name must be less than 50 characters"),
  purpose: z.string()
    .min(20, "Purpose must be at least 20 characters")
    .max(500, "Purpose must be less than 500 characters"),
  keywords: z.string()
    .min(3, "Add at least one keyword")
    .max(200, "Keywords must be less than 200 characters"),
  exampleReply: z.string()
    .min(20, "Example reply must be at least 20 characters")
    .max(500, "Example reply must be less than 500 characters"),
  personalityType: z.enum([
    "professional",
    "friendly",
    "witty",
    "empathetic",
    "technical",
    "creative"
  ]),
});

export const agentCreationSchema = z.object({
  name: z.string()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name must be less than 50 characters"),
  keywords: z.string()
    .min(3, "Add at least one keyword")
    .max(200, "Keywords must be less than 200 characters"),
  schedule: z.enum(["hourly", "daily", "weekly"])
});

export type AgentFormValues = z.infer<typeof agentFormSchema>;
export type AgentCreationValues = z.infer<typeof agentCreationSchema>;