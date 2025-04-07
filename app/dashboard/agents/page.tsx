"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ActiveAgentsCard } from "@/components/dashboard/agents/active-agents-card";
import { CreateAgentDialog } from "@/components/dashboard/agents/create-agent-dialog";

export default function AgentsPage() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  return (
    <DashboardShell>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-fence-green">
            Agent Management
          </h1>
          <p className="text-lg text-norfolk-green">
            Manage your Twitter automation agents
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Agent
        </Button>
      </div>
      
      <ActiveAgentsCard />
      <CreateAgentDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </DashboardShell>
  );
}