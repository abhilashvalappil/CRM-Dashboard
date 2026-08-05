"use client";

import React from "react";
import { Customer } from "../types";
import { AlertTriangle, X, Trash2 } from "lucide-react";

interface CustomerDeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  customer: Customer | null;
}

export function CustomerDeleteDialog({
  isOpen,
  onClose,
  onConfirm,
  customer,
}: CustomerDeleteDialogProps) {
  if (!isOpen || !customer) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-destructive/10 px-6 py-4">
          <div className="flex items-center gap-2.5 text-destructive">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <h3
              id="delete-dialog-title"
              className="text-base font-bold tracking-tight"
            >
              Confirm Customer Deletion
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="px-6 py-5 space-y-3 text-sm">
          <p className="text-foreground font-medium">
            Are you sure you want to delete customer{" "}
            <strong className="text-destructive font-bold">{customer.name}</strong>?
          </p>
          <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs text-muted-foreground space-y-1">
            <p>
              <strong className="text-foreground">Company:</strong> {customer.company}
            </p>
            <p>
              <strong className="text-foreground">Email:</strong> {customer.email}
            </p>
            <p className="text-destructive font-semibold pt-1">
              This action cannot be undone and will permanently delete the customer record.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90 transition-colors shadow-xs"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete Customer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
