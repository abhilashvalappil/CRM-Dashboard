"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
  fullWidth?: boolean;
}

const sizeClasses = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-2",
  lg: "h-8 w-8 border-3",
};

/**
 * LoadingSpinner Component
 * Reusable animated loading spinner with flexible size options and optional text label.
 */
export function LoadingSpinner({
  size = "md",
  className,
  label,
  fullWidth = false,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2.5 text-muted-foreground",
        fullWidth && "w-full py-8",
        className
      )}
      role="status"
      aria-label={label || "Loading..."}
    >
      <Loader2 className={cn("animate-spin text-primary shrink-0", sizeClasses[size])} />
      {label && <span className="text-xs font-medium text-muted-foreground">{label}</span>}
    </div>
  );
}
