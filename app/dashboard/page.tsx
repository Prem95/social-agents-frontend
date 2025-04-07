"use client";

import { useEffect, useState } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { AgentOverviewPanel } from "@/components/dashboard/agents/overview-panel";
import { AgentCreationCard } from "@/components/dashboard/agents/creation-card";
import { AgentStatisticsTable } from "@/components/dashboard/agents/statistics-table";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Set up auto-refresh interval
    const interval = setInterval(() => {
      refreshDashboard();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  const refreshDashboard = async () => {
    try {
      // Fetch updated dashboard data
      // This will be implemented with real API calls
      setIsLoading(false);
    } catch (error) {
      console.error("Error refreshing dashboard:", error);
      toast({
        title: "Error",
        description: "Failed to refresh dashboard data",
        variant: "destructive",
      });
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-fence-green">
          Agent Management
        </h1>
        <p className="text-lg text-norfolk-green">
          Manage your Twitter automation agents
        </p>
      </div>
      
      <div className="grid gap-6">
        <AgentOverviewPanel />
        
        <div className="grid gap-6 md:grid-cols-2">
          <AgentCreationCard />
          <AgentStatisticsTable />
        </div>
      </div>
    </DashboardShell>
  );
}