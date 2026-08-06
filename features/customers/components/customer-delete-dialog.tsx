"use client";

import React, { useEffect, useRef, useCallback } from "react";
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
  // Auto-focus Cancel button (safer default for destructive action)
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => cancelRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Escape key to close
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  if (!isOpen || !customer) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-destructive/20 bg-destructive/5 px-6 py-4">
          <div className="flex items-center gap-2.5 text-destructive">
            <AlertTriangle aria-hidden="true" className="h-5 w-5 shrink-0" />
            <h3
              id="delete-dialog-title"
              className="text-base font-bold tracking-tight"
            >
              Confirm Deletion
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close dialog"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div id="delete-dialog-description" className="px-6 py-5 space-y-3.5 text-sm">
          <p className="text-foreground font-medium leading-relaxed">
            Are you sure you want to permanently delete{" "}
            <strong className="text-destructive font-bold">{customer.name}</strong>?
          </p>
          <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground space-y-1.5">
            <p>
              <strong className="text-foreground font-semibold">Company:</strong>{" "}
              {customer.company}
            </p>
            <p>
              <strong className="text-foreground font-semibold">Email:</strong>{" "}
              {customer.email}
            </p>
            <p className="text-destructive font-semibold pt-1 border-t border-border/60 mt-1.5">
              ⚠ This action cannot be undone.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-end gap-3">
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            className="rounded-lg border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90 hover:shadow-md active:scale-[0.97] transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/40"
          >
            <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Delete Customer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
