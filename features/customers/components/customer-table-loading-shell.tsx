"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { CustomerTableSkeleton } from "./customer-table-skeleton";

/**
 * CustomerTableLoadingShell
 * Renders the full table chrome (header bar + column headers + skeleton rows)
 * used as the Suspense fallback while CustomerTable is resolving useSearchParams.
 * Matches the exact visual structure of CustomerTable to avoid layout shift.
 */
export function CustomerTableLoadingShell({ rowCount = 8 }: { rowCount?: number }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm animate-in fade-in duration-200">
      {/* Header bar — mirrors search + action button area */}
      <div className="flex flex-col gap-3 p-4 border-b border-border bg-card">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search input skeleton */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <Skeleton className="h-9 w-full sm:w-80 rounded-lg" />
          </div>
          {/* Add button + count skeleton */}
          <div className="flex items-center gap-3 self-end sm:self-center">
            <Skeleton className="h-7 w-28 rounded-lg" />
            <Skeleton className="h-4 w-36 rounded" />
          </div>
        </div>
        {/* Filter bar skeleton */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-7 w-24 rounded-md" />
          <Skeleton className="h-7 w-20 rounded-md" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-foreground">
          <thead className="bg-muted/50 text-xs uppercase font-semibold text-muted-foreground border-b border-border">
            <tr>
              <th className="w-10 px-3 py-3.5" aria-hidden="true" />
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Email</th>
              <th className="px-6 py-3.5">Phone</th>
              <th className="px-6 py-3.5">Company</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Last Contact Date</th>
              <th className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <CustomerTableSkeleton rowCount={rowCount} />
        </table>
      </div>

      {/* Pagination footer skeleton */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border bg-muted/20 px-6 py-3.5">
        <div className="flex items-center gap-4">
          <Skeleton className="h-4 w-24 rounded" />
          <Skeleton className="h-8 w-14 rounded-md" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-20 rounded" />
          <Skeleton className="h-8 w-8 rounded-lg" />
          <Skeleton className="h-8 w-8 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
