"use client";

import React, { useState, useMemo } from "react";
import { Customer, CustomerStatus } from "../types";
import { MoreHorizontal, Mail, Phone, ExternalLink, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

import { mockCustomers } from "../data/mock-customers";
export { mockCustomers };

interface CustomerTableProps {
  /**
   * Optional custom data array. Defaults to mockCustomers if omitted.
   */
  data?: Customer[];
  /**
   * Callback fired when clicking a row action
   */
  onCustomerSelect?: (customer: Customer) => void;
  /**
   * Optional initial search term
   */
  initialSearch?: string;
}

/**
 * StatusBadge Component
 * Renders color-coded status badge for Active / Inactive states.
 */
function StatusBadge({ status }: { status: CustomerStatus }) {
  const isActive = status === "active";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border transition-colors",
        isActive
          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
          : "bg-slate-500/15 text-slate-700 dark:text-slate-400 border-slate-500/20"
      )}
    >
      <span
        className={cn(
          "mr-1.5 h-1.5 w-1.5 rounded-full",
          isActive ? "bg-emerald-500" : "bg-slate-400"
        )}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

/**
 * CustomerTable Component
 * Displays customer data with debounced search bar filtering across name, email, or company.
 */
export function CustomerTable({
  data = mockCustomers,
  onCustomerSelect,
  initialSearch = "",
}: CustomerTableProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Filter customers by name, email, or company using debounced search term
  const filteredCustomers = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    if (!term) return data;

    return data.filter(
      (customer) =>
        customer.name.toLowerCase().includes(term) ||
        customer.email.toLowerCase().includes(term) ||
        customer.company.toLowerCase().includes(term)
    );
  }, [data, debouncedSearch]);

  // Helper to extract initials for avatar placeholder
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {/* Debounced Search Bar Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-b border-border bg-card">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or company..."
            className="w-full rounded-lg border border-input bg-background pl-9 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {debouncedSearch && (
          <div className="text-xs text-muted-foreground">
            Found <strong className="font-semibold text-foreground">{filteredCustomers.length}</strong> matching customer{filteredCustomers.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>

      {/* Scrollable Responsive Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-foreground">
          {/* Table Header */}
          <thead className="bg-muted/50 text-xs uppercase font-semibold text-muted-foreground border-b border-border">
            <tr>
              <th scope="col" className="px-6 py-3.5">
                Name
              </th>
              <th scope="col" className="px-6 py-3.5">
                Email
              </th>
              <th scope="col" className="px-6 py-3.5">
                Phone
              </th>
              <th scope="col" className="px-6 py-3.5">
                Company
              </th>
              <th scope="col" className="px-6 py-3.5">
                Status
              </th>
              <th scope="col" className="px-6 py-3.5">
                Last Contact Date
              </th>
              <th scope="col" className="px-6 py-3.5 text-right">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-border/60">
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Search className="h-8 w-8 text-muted-foreground/40" />
                    <p className="font-medium text-sm text-foreground">No customers found</p>
                    <p className="text-xs text-muted-foreground">
                      No records matched &quot;{debouncedSearch}&quot;
                    </p>
                    <button
                      onClick={() => setSearchTerm("")}
                      className="mt-2 text-xs font-semibold text-primary hover:underline"
                    >
                      Clear search query
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => onCustomerSelect?.(customer)}
                  className="group hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  {/* Name */}
                  <td className="px-6 py-4 font-medium whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs border border-primary/20">
                        {getInitials(customer.name)}
                      </div>
                      <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {customer.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-muted-foreground/70" />
                      <span>{customer.email}</span>
                    </div>
                  </td>

                  {/* Phone */}
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-muted-foreground/70" />
                      <span>{customer.phone}</span>
                    </div>
                  </td>

                  {/* Company */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                    {customer.company}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={customer.status} />
                  </td>

                  {/* Last Contact Date */}
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    {new Date(customer.lastContact).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onCustomerSelect?.(customer);
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-label={`Actions for ${customer.name}`}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Meta Summary */}
      <div className="flex items-center justify-between border-t border-border bg-muted/20 px-6 py-3 text-xs text-muted-foreground">
        <span>
          Showing <strong className="font-semibold text-foreground">{filteredCustomers.length}</strong>
          {debouncedSearch ? ` of ${data.length}` : ""} total customers
        </span>
        <span className="flex items-center gap-1">
          <ExternalLink className="h-3 w-3" /> Data live synced
        </span>
      </div>
    </div>
  );
}
