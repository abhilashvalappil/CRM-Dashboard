import React from "react";
import { UserCheck } from "lucide-react";

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h2 className="text-2xl font-bold text-foreground">Leads Qualification</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Capture, score, and convert incoming leads.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
          <UserCheck className="h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Leads Dashboard</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Lead capture lists and status tracking will be rendered here.
          </p>
        </div>
      </div>
    </div>
  );
}
