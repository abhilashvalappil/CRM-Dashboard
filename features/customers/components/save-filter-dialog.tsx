"use client";

import React, { useState, useEffect, useCallback } from "react";
import { CustomerFilterState } from "../types/filter.types";
import { X, BookmarkPlus, Filter } from "lucide-react";

interface SaveFilterDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  filters: CustomerFilterState;
}

export function SaveFilterDialog({
  isOpen,
  onClose,
  onSave,
  filters,
}: SaveFilterDialogProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setName("");
      setError("");
    }
  }, [isOpen]);

  // Escape key to close
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Filter preset name is required");
      return;
    }
    onSave(name.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-filter-dialog-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-muted/30 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <BookmarkPlus aria-hidden="true" className="h-5 w-5 text-primary shrink-0" />
            <h3
              id="save-filter-dialog-title"
              className="text-base font-bold tracking-tight text-foreground"
            >
              Save Filter Preset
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

        {/* Content & Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-5 space-y-4 text-xs">

            {/* Filter Criteria Summary Preview */}
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Filter aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Current Filter Summary</span>
              </p>
              <div className="rounded-lg border border-border bg-muted/30 px-3.5 py-3 text-xs space-y-1.5 text-muted-foreground">
                {filters.status.length > 0 && (
                  <p>
                    <strong className="text-foreground font-semibold">Status:</strong>{" "}
                    <span className="capitalize">{filters.status.join(", ")}</span>
                  </p>
                )}
                {filters.companies.length > 0 && (
                  <p>
                    <strong className="text-foreground font-semibold">Company:</strong>{" "}
                    <span>{filters.companies.join(", ")}</span>
                  </p>
                )}
                {(filters.dateRange.from || filters.dateRange.to) && (
                  <p>
                    <strong className="text-foreground font-semibold">Date:</strong>{" "}
                    <span>
                      {filters.dateRange.from || "Any"} to {filters.dateRange.to || "Any"}
                    </span>
                  </p>
                )}
                {filters.phone.trim() !== "" && (
                  <p>
                    <strong className="text-foreground font-semibold">Phone:</strong>{" "}
                    <span>&quot;{filters.phone}&quot;</span>
                  </p>
                )}
                {filters.email.trim() !== "" && (
                  <p>
                    <strong className="text-foreground font-semibold">Email:</strong>{" "}
                    <span>&quot;{filters.email}&quot;</span>
                  </p>
                )}
              </div>
            </div>

            {/* Preset Name Input */}
            <div className="space-y-1.5">
              <label htmlFor="preset-name-input" className="font-semibold text-foreground block">
                Preset Name{" "}
                <span className="text-destructive" aria-hidden="true">*</span>
                <span className="sr-only">(required)</span>
              </label>
              <input
                id="preset-name-input"
                type="text"
                placeholder="e.g. Active Enterprise Clients"
                value={name}
                required
                aria-required="true"
                aria-invalid={!!error}
                aria-describedby={error ? "preset-name-error" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                autoFocus
                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground hover:border-ring/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-200"
              />
              {error && (
                <p id="preset-name-error" role="alert" className="text-[11px] font-medium text-destructive">
                  {error}
                </p>
              )}
            </div>

          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-input bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 hover:shadow-md active:scale-[0.97] transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BookmarkPlus aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Save Preset</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
