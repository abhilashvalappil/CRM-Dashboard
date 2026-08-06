"use client";

import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

/**
 * ErrorState Component
 * Reusable component for displaying clean error messages with retry actions across dashboard views.
 */
export function ErrorState({
  title = "Something went wrong",
  message = "Failed to load data. Please try again or refresh the page.",
  onRetry,
  retryLabel = "Try Again",
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 rounded-xl border border-destructive/20 bg-destructive/5 animate-in fade-in duration-300",
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 border border-destructive/20 mb-4 shadow-sm">
        <AlertTriangle aria-hidden="true" className="h-7 w-7 text-destructive" />
      </div>

      <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
      <p className="mt-1.5 text-xs text-muted-foreground max-w-md leading-relaxed">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90 active:scale-[0.97] transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/40"
        >
          <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{retryLabel}</span>
        </button>
      )}
    </div>
  );
}
