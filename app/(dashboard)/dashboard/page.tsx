import React from "react";
import { DollarSign, Users, Briefcase, TrendingUp } from "lucide-react";

/**
 * Dashboard Overview Page Placeholder
 * Displays overview stats and KPI summary placeholders.
 */
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Header Banner */}
      <div className="rounded-2xl bg-primary/10 border border-primary/20 p-6 md:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Welcome back, Alex 👋
        </h2>
        <p className="text-sm text-muted-foreground mt-2 max-w-xl">
          Here is what is happening across your CRM pipeline today. Track active leads, closing deals, and team metrics.
        </p>
      </div>

      {/* Overview Metric Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Revenue</span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-foreground">$128,450</div>
          <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +12.5% from last month
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Customers</span>
            <Users className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-foreground">1,248</div>
          <p className="text-xs text-muted-foreground font-medium">+48 new accounts</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Open Deals</span>
            <Briefcase className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-foreground">42 Deals</div>
          <p className="text-xs text-muted-foreground font-medium">$340K potential pipeline</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Win Rate</span>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-foreground">64.2%</div>
          <p className="text-xs text-emerald-600 font-medium">+3.1% vs Q2 target</p>
        </div>
      </div>

      {/* Main Content Area Placeholder */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4">
          Recent Activity & Performance Chart
        </h3>
        <div className="h-64 rounded-lg bg-muted/40 flex items-center justify-center border border-dashed border-border text-muted-foreground text-sm">
          Analytics revenue charts & activity streams placeholder
        </div>
      </div>
    </div>
  );
}
