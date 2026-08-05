"use client";

import React, { useState } from "react";
import { CustomerFilterState } from "../types/filter.types";
import { SavedFilterPreset } from "../types/saved-filter.types";
import { CustomerStatus } from "../types";
import {
  X,
  Filter,
  Check,
  Calendar,
  Phone,
  Mail,
  Building2,
  CheckSquare,
  Square,
  Search,
  RotateCcw,
  Bookmark,
  BookmarkPlus,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  draftFilters: CustomerFilterState;
  onDraftFiltersChange: React.Dispatch<React.SetStateAction<CustomerFilterState>>;
  onApply: () => void;
  onClear: () => void;
  availableCompanies: string[];
  savedPresets?: SavedFilterPreset[];
  onSelectPreset?: (preset: SavedFilterPreset) => void;
  onDeletePreset?: (id: string) => void;
  onOpenSaveDialog?: () => void;
  activePresetId?: string | null;
}

export function FilterSidebar({
  isOpen,
  onClose,
  draftFilters,
  onDraftFiltersChange,
  onApply,
  onClear,
  availableCompanies,
  savedPresets = [],
  onSelectPreset,
  onDeletePreset,
  onOpenSaveDialog,
  activePresetId,
}: FilterSidebarProps) {
  const [companySearch, setCompanySearch] = useState("");

  if (!isOpen) return null;

  // Toggle status checkbox
  const toggleStatus = (status: CustomerStatus) => {
    onDraftFiltersChange((prev) => {
      const exists = prev.status.includes(status);
      return {
        ...prev,
        status: exists
          ? prev.status.filter((s) => s !== status)
          : [...prev.status, status],
      };
    });
  };

  // Toggle company checkbox
  const toggleCompany = (company: string) => {
    onDraftFiltersChange((prev) => {
      const exists = prev.companies.includes(company);
      return {
        ...prev,
        companies: exists
          ? prev.companies.filter((c) => c !== company)
          : [...prev.companies, company],
      };
    });
  };

  // Filter available companies by inner search term
  const filteredAvailableCompanies = availableCompanies.filter((c) =>
    c.toLowerCase().includes(companySearch.trim().toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-background/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-200">
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md bg-card border-l border-border shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/30">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Filter Customers</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Filter Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 text-sm">
            
            {/* 1. Status Filter (Checkboxes) */}
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <span>Status</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["active", "inactive"] as CustomerStatus[]).map((st) => {
                  const isChecked = draftFilters.status.includes(st);
                  return (
                    <button
                      type="button"
                      key={st}
                      onClick={() => toggleStatus(st)}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 rounded-lg border text-sm font-medium transition-all",
                        isChecked
                          ? "border-primary bg-primary/10 text-primary shadow-xs"
                          : "border-input bg-background text-foreground hover:bg-accent hover:border-accent"
                      )}
                    >
                      <span className="capitalize">{st}</span>
                      {isChecked ? (
                        <CheckSquare className="h-4 w-4 text-primary shrink-0" />
                      ) : (
                        <Square className="h-4 w-4 text-muted-foreground shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <hr className="border-border/60" />

            {/* 2. Company Filter (Multi-select checklist with filter input) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Company</span>
                </label>
                {draftFilters.companies.length > 0 && (
                  <span className="text-xs text-primary font-medium">
                    {draftFilters.companies.length} selected
                  </span>
                )}
              </div>

              {/* Company Search Input */}
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search companies..."
                  value={companySearch}
                  onChange={(e) => setCompanySearch(e.target.value)}
                  className="w-full rounded-md border border-input bg-background pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>

              {/* Company List Box */}
              <div className="max-h-40 overflow-y-auto space-y-1 rounded-md border border-input bg-background p-1">
                {filteredAvailableCompanies.length === 0 ? (
                  <p className="p-2 text-xs text-muted-foreground text-center">
                    No companies found
                  </p>
                ) : (
                  filteredAvailableCompanies.map((comp) => {
                    const isSelected = draftFilters.companies.includes(comp);
                    return (
                      <button
                        type="button"
                        key={comp}
                        onClick={() => toggleCompany(comp)}
                        className={cn(
                          "w-full flex items-center justify-between px-2.5 py-1.5 rounded text-xs text-left transition-colors",
                          isSelected
                            ? "bg-primary/10 text-primary font-medium"
                            : "hover:bg-muted text-foreground"
                        )}
                      >
                        <span className="truncate pr-2">{comp}</span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <hr className="border-border/60" />

            {/* 3. Date Range Filter (Last Contact) */}
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Last Contact Date Range</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-muted-foreground mb-1 block">From</label>
                  <input
                    type="date"
                    value={draftFilters.dateRange.from || ""}
                    onChange={(e) =>
                      onDraftFiltersChange((prev) => ({
                        ...prev,
                        dateRange: { ...prev.dateRange, from: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-xs text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground mb-1 block">To</label>
                  <input
                    type="date"
                    value={draftFilters.dateRange.to || ""}
                    onChange={(e) =>
                      onDraftFiltersChange((prev) => ({
                        ...prev,
                        dateRange: { ...prev.dateRange, to: e.target.value },
                      }))
                    }
                    className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-xs text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>
              </div>
            </div>

            <hr className="border-border/60" />

            {/* 4. Phone Number Filter (Partial match) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                <span>Phone Number</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter by phone number..."
                  value={draftFilters.phone}
                  onChange={(e) =>
                    onDraftFiltersChange((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-input bg-background pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
            </div>

            <hr className="border-border/60" />

            {/* 5. Email Filter (Partial match) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                <span>Email Address</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter by email address..."
                  value={draftFilters.email}
                  onChange={(e) =>
                    onDraftFiltersChange((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-input bg-background pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
            </div>

            {/* 6. Saved Filter Presets Section */}
            {savedPresets.length > 0 && onSelectPreset && (
              <>
                <hr className="border-border/60" />
                <div className="space-y-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Bookmark className="h-3.5 w-3.5 text-primary" />
                    <span>Saved Presets</span>
                  </label>

                  <div className="space-y-1.5 max-h-36 overflow-y-auto">
                    {savedPresets.map((preset) => {
                      const isActive = activePresetId === preset.id;
                      return (
                        <div
                          key={`sidebar-preset-${preset.id}`}
                          className={cn(
                            "group flex items-center justify-between px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer",
                            isActive
                              ? "border-primary bg-primary/10 text-primary font-medium"
                              : "border-input bg-background hover:bg-accent text-foreground"
                          )}
                          onClick={() => {
                            onSelectPreset(preset);
                            onClose();
                          }}
                        >
                          <div className="flex items-center gap-2 truncate pr-2">
                            <Bookmark className="h-3.5 w-3.5 shrink-0 text-primary" />
                            <span className="truncate">{preset.name}</span>
                          </div>

                          {onDeletePreset && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeletePreset(preset.id);
                              }}
                              className="rounded-md p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                              aria-label={`Delete preset ${preset.name}`}
                              title="Delete preset"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-input bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>

            {onOpenSaveDialog && (
              <button
                type="button"
                onClick={onOpenSaveDialog}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Save</span>
              </button>
            )}

            <button
              type="button"
              onClick={onApply}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
            >
              <span>Apply Filters</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
