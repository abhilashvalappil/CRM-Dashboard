"use client";

import React, { useRef, useCallback, Suspense } from "react";
import { Plus, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomerTable } from "@/features/customers/components/customer-table";
import { CustomerTableSkeleton } from "@/features/customers/components/customer-table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Customers Page View
 * Renders the Customer Dashboard header actions and responsive CustomerTable component inside a Suspense boundary.
 */
export default function CustomersPage() {
  const addTriggerRef = useRef<(() => void) | null>(null);

  const handleRegisterAddTrigger = useCallback((fn: () => void) => {
    addTriggerRef.current = fn;
  }, []);

  const handleAddClick = () => {
    if (addTriggerRef.current) {
      addTriggerRef.current();
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4 sm:pb-5">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Customer Dashboard
          </h2>
          <p className="text-sm text-muted-foreground mt-1 hidden sm:block">
            Manage client accounts, track contacts, and view lifetime account metrics.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Filter</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button size="sm" className="gap-1.5" onClick={handleAddClick}>
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Customer</span>
          </Button>
        </div>
      </div>

      {/* Responsive Customer Table Component wrapped in Suspense for useSearchParams */}
      <Suspense
        fallback={
          <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm animate-in fade-in duration-200">
            <div className="flex items-center gap-3 p-3 sm:p-4 border-b border-border bg-card">
              <Skeleton className="h-9 flex-1 rounded-lg" />
              <Skeleton className="h-9 w-9 rounded-lg shrink-0" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-foreground">
                <thead className="bg-muted/50 text-xs uppercase font-semibold text-muted-foreground border-b border-border">
                  <tr>
                    <th className="w-10 px-3 py-3.5" />
                    <th className="px-4 py-3.5 sm:px-6">Name</th>
                    <th className="hidden sm:table-cell px-6 py-3.5">Email</th>
                    <th className="hidden md:table-cell px-6 py-3.5">Phone</th>
                    <th className="hidden md:table-cell px-6 py-3.5">Company</th>
                    <th className="px-4 py-3.5 sm:px-6">Status</th>
                    <th className="hidden lg:table-cell px-6 py-3.5">Last Contact</th>
                    <th className="px-3 py-3.5 sm:px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <CustomerTableSkeleton rowCount={5} />
              </table>
            </div>
          </div>
        }
      >
        <CustomerTable onRegisterAddTrigger={handleRegisterAddTrigger} />
      </Suspense>
    </div>
  );
}
