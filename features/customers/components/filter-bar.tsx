"use client";

import React from "react";
import { CustomerFilterState } from "../types/filter.types";
import { SavedFilterPreset } from "../types/saved-filter.types";
import { SavedFilterMenu } from "./saved-filter-menu";
import { Filter, X, RotateCcw, SlidersHorizontal, BookmarkPlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  appliedFilters: CustomerFilterState;
  activeFilterCount: number;
  onOpenSidebar: () => void;
  onClearAll: () => void;
  onRemoveField: <K extends keyof CustomerFilterState>(
    field: K,
    valToRemove?: string
  ) => void;
  savedPresets?: SavedFilterPreset[];
  onSelectPreset?: (preset: SavedFilterPreset) => void;
  onDeletePreset?: (id: string) => void;
  onOpenSaveDialog?: () => void;
  activePresetId?: string | null;
}

export function FilterBar({
  appliedFilters,
  activeFilterCount,
  onOpenSidebar,
  onClearAll,
  onRemoveField,
  savedPresets = [],
  onSelectPreset,
  onDeletePreset,
  onOpenSaveDialog,
  activePresetId,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Primary Filter Button with Visual Active Count Indicator */}
      <button
        type="button"
        onClick={onOpenSidebar}
        aria-label={activeFilterCount > 0 ? `Filters, ${activeFilterCount} active` : "Open filters"}
        className={cn(
          "relative inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          activeFilterCount > 0
            ? "border-primary bg-primary/10 text-primary hover:bg-primary/20 ring-1 ring-primary/30"
            : "border-input bg-background text-foreground hover:bg-accent hover:border-ring/30"
        )}
      >
        <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5" />
        <span>Filters</span>
        {activeFilterCount > 0 ? (
          <span className="inline-flex items-center justify-center rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground shadow-sm animate-in zoom-in duration-150">
            {activeFilterCount}
          </span>
        ) : (
          <span className="text-[10px] text-muted-foreground font-normal">All</span>
        )}
      </button>

      {/* Saved Presets Dropdown Menu */}
      {savedPresets.length > 0 && onSelectPreset && onDeletePreset && (
        <SavedFilterMenu
          presets={savedPresets}
          onSelectPreset={onSelectPreset}
          onDeletePreset={onDeletePreset}
          activePresetId={activePresetId}
        />
      )}

      {/* Save Active Filter Preset Button */}
      {activeFilterCount > 0 && onOpenSaveDialog && (
        <button
          type="button"
          onClick={onOpenSaveDialog}
          className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/15 active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-sm"
        >
          <BookmarkPlus aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Save Preset</span>
        </button>
      )}

      {/* Visual Indicator Summary Pill when filters are active — hidden on mobile */}
      {activeFilterCount > 0 && (
        <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-2.5 py-1 text-xs font-medium text-primary">
          <Filter aria-hidden="true" className="h-3 w-3" />
          <span>{activeFilterCount} active filter{activeFilterCount > 1 ? "s" : ""} applied</span>
        </div>
      )}

          {/* Active Filter Chips */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Status Chips */}
              {appliedFilters.status.map((st) => (
                <span
                  key={`status-${st}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-secondary/80 px-2.5 py-1.5 text-xs font-medium text-secondary-foreground border border-border shadow-sm hover:bg-secondary transition-all duration-150"
                >
                  <span>Status: <strong className="capitalize text-foreground">{st}</strong></span>
                  <button
                    type="button"
                    onClick={() => onRemoveField("status", st)}
                    className="rounded-full p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-150"
                    aria-label={`Remove status filter: ${st}`}
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {/* Company Chips */}
              {appliedFilters.companies.map((comp) => (
                <span
                  key={`company-${comp}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-secondary/80 px-2.5 py-1.5 text-xs font-medium text-secondary-foreground border border-border shadow-sm hover:bg-secondary transition-all duration-150"
                >
                  <span>Company: <strong className="text-foreground">{comp}</strong></span>
                  <button
                    type="button"
                    onClick={() => onRemoveField("companies", comp)}
                    className="rounded-full p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-150"
                    aria-label={`Remove company filter: ${comp}`}
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {/* Date Range Chip */}
              {(appliedFilters.dateRange.from || appliedFilters.dateRange.to) && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary/80 px-2.5 py-1.5 text-xs font-medium text-secondary-foreground border border-border shadow-sm hover:bg-secondary transition-all duration-150">
                  <span>
                    Date:{" "}
                    <strong className="text-foreground">
                      {appliedFilters.dateRange.from || "Any"} to{" "}
                      {appliedFilters.dateRange.to || "Any"}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveField("dateRange")}
                    className="rounded-full p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-150"
                    aria-label="Remove date range filter"
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                </span>
              )}

              {/* Phone Chip */}
              {appliedFilters.phone.trim() !== "" && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary/80 px-2.5 py-1.5 text-xs font-medium text-secondary-foreground border border-border shadow-sm hover:bg-secondary transition-all duration-150">
                  <span>Phone: <strong className="text-foreground">&quot;{appliedFilters.phone}&quot;</strong></span>
                  <button
                    type="button"
                    onClick={() => onRemoveField("phone")}
                    className="rounded-full p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-150"
                    aria-label="Remove phone filter"
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                </span>
              )}

              {/* Email Chip */}
              {appliedFilters.email.trim() !== "" && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary/80 px-2.5 py-1.5 text-xs font-medium text-secondary-foreground border border-border shadow-sm hover:bg-secondary transition-all duration-150">
                  <span>Email: <strong className="text-foreground">&quot;{appliedFilters.email}&quot;</strong></span>
                  <button
                    type="button"
                    onClick={() => onRemoveField("email")}
                    className="rounded-full p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-150"
                    aria-label="Remove email filter"
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                </span>
              )}

              {/* Clear All Link/Button */}
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-destructive transition-all duration-150 px-1.5 py-0.5 ml-0.5 rounded hover:bg-destructive/5"
                aria-label="Reset all filters"
              >
                <RotateCcw aria-hidden="true" className="h-3 w-3" />
                <span>Reset filters</span>
              </button>
            </div>
          )}
    </div>
  );
}
