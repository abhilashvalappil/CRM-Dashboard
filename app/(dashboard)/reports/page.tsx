import React from "react";
import { BarChart3 } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h2 className="text-2xl font-bold text-foreground">CRM Reports & Analytics</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Detailed sales performance, churn rates, and team analytics.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
          <BarChart3 className="h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Reports & Analytics Dashboard</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Interactive chart widgets and downloadable reporting metrics will be rendered here.
          </p>
        </div>
      </div>
    </div>
  );
}
