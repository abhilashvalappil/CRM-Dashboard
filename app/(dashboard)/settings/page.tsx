import React from "react";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h2 className="text-2xl font-bold text-foreground">CRM System Settings</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Configure organization settings, team roles, and integrations.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
          <Settings className="h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Settings & Configuration</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Account preferences, team member management, and security options will be rendered here.
          </p>
        </div>
      </div>
    </div>
  );
}
