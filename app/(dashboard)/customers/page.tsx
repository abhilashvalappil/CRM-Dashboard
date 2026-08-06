"use client";

import { Suspense } from "react";
import { CustomerTable } from "@/features/customers/components/customer-table";
import { CustomerTableLoadingShell } from "@/features/customers/components/customer-table-loading-shell";

/**
 * Customers Page View
 * Renders the responsive CustomerTable component inside a Suspense boundary
 * so useSearchParams resolve gracefully on the server.
 */
export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <Suspense fallback={<CustomerTableLoadingShell rowCount={8} />}>
        <CustomerTable />
      </Suspense>
    </div>
  );
}
