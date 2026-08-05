import React from "react";
import { Briefcase } from "lucide-react";

export default function DealsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-5">
        <h2 className="text-2xl font-bold text-foreground">Deals Pipeline</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Drag and drop deal stages (dnd-kit Kanban view).
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
          <Briefcase className="h-10 w-10 text-muted-foreground" />
          <h3 className="text-lg font-semibold">Kanban Pipeline View</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Interactive drag-and-drop Kanban board for lead stages will be rendered here.
          </p>
        </div>
      </div>
    </div>
  );
}
