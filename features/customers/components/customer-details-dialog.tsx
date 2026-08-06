"use client";

import React, { useCallback } from "react";
import { CustomerDetailsDialogProps } from "../types/details.types";
import { CustomerStatus } from "../types";
import {
  X,
  Mail,
  Phone,
  Building2,
  Calendar,
  FileText,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * StatusBadge Component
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
      aria-label={`Status: ${isActive ? "Active" : "Inactive"}`}
    >
      <span
        aria-hidden="true"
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
 * CustomerDetailsDialog Component
 * Reusable modal displaying full details for a selected customer.
 */
export function CustomerDetailsDialog({
  customer,
  isOpen,
  onClose,
}: CustomerDetailsDialogProps) {
  // Escape key to close
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  if (!isOpen || !customer) return null;

  // Extract initials for placeholder avatar
  const initials = customer.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Format last contact date
  const formattedLastContact = new Date(customer.lastContact).toLocaleDateString(
    "en-US",
    {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  // Format annual account value if available
  const formattedValue = customer.value
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(customer.value)
    : "N/A";

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onKeyDown={handleKeyDown}
    >
      {/* Modal Card Box */}
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-details-title"
      >
        {/* Header with Avatar Banner */}
        <div className="relative border-b border-border bg-muted/30 px-6 py-5">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close customer details"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg border-2 border-primary/20 shadow-sm select-none"
              aria-hidden="true"
            >
              {initials}
            </div>

            <div className="space-y-1.5 pr-8 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  id="customer-details-title"
                  className="text-xl font-bold tracking-tight text-foreground"
                >
                  {customer.name}
                </h3>
                <StatusBadge status={customer.status} />
              </div>
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Building2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{customer.company}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Content Details Grid */}
        <div className="px-6 py-5 space-y-5 text-sm">

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {/* Email Field */}
            <div className="rounded-lg border border-border/80 bg-background/50 p-3.5 space-y-1.5 hover:border-ring/40 transition-colors duration-150">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Mail aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Email Address</span>
              </span>
              <a
                href={`mailto:${customer.email}`}
                className="text-xs font-medium text-foreground hover:text-primary transition-colors duration-150 block truncate underline-offset-2 hover:underline"
              >
                {customer.email}
              </a>
            </div>

            {/* Phone Field */}
            <div className="rounded-lg border border-border/80 bg-background/50 p-3.5 space-y-1.5 hover:border-ring/40 transition-colors duration-150">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Phone aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Phone Number</span>
              </span>
              <a
                href={`tel:${customer.phone}`}
                className="text-xs font-medium text-foreground hover:text-primary transition-colors duration-150 block truncate underline-offset-2 hover:underline"
              >
                {customer.phone}
              </a>
            </div>

            {/* Company Field */}
            <div className="rounded-lg border border-border/80 bg-background/50 p-3.5 space-y-1.5 hover:border-ring/40 transition-colors duration-150">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Building2 aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Company</span>
              </span>
              <p className="text-xs font-medium text-foreground truncate">
                {customer.company}
              </p>
            </div>

            {/* Last Contact Date Field */}
            <div className="rounded-lg border border-border/80 bg-background/50 p-3.5 space-y-1.5 hover:border-ring/40 transition-colors duration-150">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Last Contact</span>
              </span>
              <p className="text-xs font-medium text-foreground">
                {formattedLastContact}
              </p>
            </div>

          </div>

          {/* Account Value Card */}
          {customer.value !== undefined && (
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/20 px-4 py-3 text-xs">
              <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
                <DollarSign aria-hidden="true" className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>Account Value</span>
              </span>
              <span className="font-bold text-foreground">{formattedValue}</span>
            </div>
          )}

          {/* Notes Section */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <FileText aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>Customer Notes</span>
            </span>
            <div className="rounded-lg border border-border bg-background p-3.5 text-xs text-foreground leading-relaxed min-h-20 max-h-36 overflow-y-auto">
              {customer.notes ? (
                <p className="whitespace-pre-wrap text-muted-foreground">{customer.notes}</p>
              ) : (
                <p className="text-muted-foreground/60 italic">No notes recorded for this customer.</p>
              )}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-border bg-muted/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
