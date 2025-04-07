import { db } from "@/lib/db";
import type { AgentFormValues } from "@/lib/validations/agent";

export async function createAgent(userId: string, data: AgentFormValues) {
  return db.agent.create({
    data: {
      name: data.name,
      modelType: data.modelType,
      userId,
      twitterAccountId: data.twitterAccountId,
      config: data.config,
    },
  });
}

export async function getAgents(userId: string) {
  return db.agent.findMany({
    where: {
      userId,
    },
    include: {
      twitterAccount: true,
      activities: {
        take: 5,
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
}