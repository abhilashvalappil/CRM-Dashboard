"use client";

import React, { useRef, useCallback, Suspense } from "react";
import { Plus, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomerTable } from "@/features/customers/components/customer-table";
import { CustomerTableLoadingShell } from "@/features/customers/components/customer-table-loading-shell";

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
            Manage client accounts, track contacts, and view lifetime account
            metrics.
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

      {/* Responsive Customer Table */}
      <Suspense fallback={<CustomerTableLoadingShell rowCount={8} />}>
        <CustomerTable onRegisterAddTrigger={handleRegisterAddTrigger} />
      </Suspense>
    </div>
  );
}