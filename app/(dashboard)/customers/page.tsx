"use client";

import React, { useRef, useCallback, Suspense } from "react";
import { Plus, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomerTable } from "@/features/customers/components/customer-table";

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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-5">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Customer Dashboard
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage client accounts, track contacts, and view lifetime account metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </Button>
          <Button size="sm" className="gap-2" onClick={handleAddClick}>
            <Plus className="h-4 w-4" />
            <span>Add Customer</span>
          </Button>
        </div>
      </div>

      {/* Responsive Customer Table Component wrapped in Suspense for useSearchParams */}
      <Suspense
        fallback={
          <div className="flex h-64 w-full items-center justify-center rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span>Loading customer database...</span>
            </div>
          </div>
        }
      >
        <CustomerTable onRegisterAddTrigger={handleRegisterAddTrigger} />
      </Suspense>
    </div>
  );
}
