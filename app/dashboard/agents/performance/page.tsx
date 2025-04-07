"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { AgentPerformanceOverview } from "@/components/dashboard/agents/performance/agent-performance-overview";
import { AgentTweetActivity } from "@/components/dashboard/agents/performance/agent-tweet-activity";
import { AgentDetailedAnalytics } from "@/components/dashboard/agents/performance/agent-detailed-analytics";

export default function AgentPerformancePage() {
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);

  return (
    <DashboardShell>
      <DashboardHeader
        heading="Agent Performance Analytics"
        text="Monitor and analyze your active Twitter automation agents"
      />
      
      <div className="space-y-8">
        <AgentPerformanceOverview onAgentSelect={setSelectedAgentId} />
        
        {selectedAgentId && (
          <>
            <AgentDetailedAnalytics agentId={selectedAgentId} />
            <AgentTweetActivity agentId={selectedAgentId} />
          </>
        )}
      </div>
    </DashboardShell>
  );
}