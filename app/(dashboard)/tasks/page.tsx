import React from "react";
import { CheckSquare } from "lucide-react";

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h2 className="text-2xl font-bold text-foreground">CRM Tasks & Follow-ups</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage upcoming customer calls, emails, and meetings.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
          <CheckSquare className="h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Tasks Management</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Task checklist and priority filters will be rendered here.
          </p>
        </div>
      </div>
    </div>
  );
}
