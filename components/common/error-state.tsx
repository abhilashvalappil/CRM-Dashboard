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
        "flex flex-col items-center justify-center text-center p-8 rounded-xl border border-destructive/20 bg-destructive/5 text-destructive animate-in fade-in duration-200",
        className
      )}
      role="alert"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-destructive/10 border border-destructive/20 mb-3.5">
        <AlertTriangle className="h-6 w-6 text-destructive" />
      </div>

      <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
      <p className="mt-1 text-xs text-muted-foreground max-w-md leading-relaxed">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-destructive px-3.5 py-1.5 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90 transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{retryLabel}</span>
        </button>
      )}
    </div>
  );
}
