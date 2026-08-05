"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface CustomerTableSkeletonProps {
  rowCount?: number;
}

/**
 * CustomerTableSkeleton Component
 * Renders realistic pulsing table skeleton rows matching the Customer Table column structure.
 * Column visibility matches the responsive breakpoints of SortableCustomerRow:
 *   - Email: sm+  | Phone, Company: md+  | Last Contact: lg+
 */
export function CustomerTableSkeleton({ rowCount = 5 }: CustomerTableSkeletonProps) {
  return (
    <tbody className="divide-y divide-border/60">
      {Array.from({ length: rowCount }).map((_, index) => (
        <tr key={`customer-skeleton-row-${index}`} className="animate-in fade-in duration-200">
          {/* 0. Drag Handle */}
          <td className="px-3 py-4 w-10">
            <Skeleton className="h-4 w-4 rounded" />
          </td>

          {/* 1. Name & Avatar — always visible */}
          <td className="px-4 py-3.5 sm:px-6 sm:py-4">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 sm:h-9 sm:w-9 rounded-full shrink-0" />
              <div className="space-y-1.5 flex-1 min-w-0">
                <Skeleton className="h-4 w-28 rounded" />
                {/* Company sub-line skeleton on mobile */}
                <Skeleton className="h-3 w-20 rounded md:hidden" />
              </div>
            </div>
          </td>

          {/* 2. Email — visible on sm+ */}
          <td className="hidden sm:table-cell px-6 py-4">
            <Skeleton className="h-3.5 w-36 rounded" />
          </td>

          {/* 3. Phone — visible on md+ */}
          <td className="hidden md:table-cell px-6 py-4">
            <Skeleton className="h-3.5 w-28 rounded" />
          </td>

          {/* 4. Company — visible on md+ */}
          <td className="hidden md:table-cell px-6 py-4">
            <Skeleton className="h-4 w-24 rounded" />
          </td>

          {/* 5. Status Badge — always visible */}
          <td className="px-4 py-3.5 sm:px-6 sm:py-4">
            <Skeleton className="h-5 w-16 rounded-full" />
          </td>

          {/* 6. Last Contact Date — visible on lg+ */}
          <td className="hidden lg:table-cell px-6 py-4">
            <Skeleton className="h-3.5 w-20 rounded" />
          </td>

          {/* 7. Action Buttons — always visible */}
          <td className="px-3 py-3.5 sm:px-6 sm:py-4 text-right">
            <div className="flex items-center justify-end gap-0.5 sm:gap-1">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  );
}
