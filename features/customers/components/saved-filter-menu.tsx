"use client";

import React, { useState, useRef, useEffect } from "react";
import { SavedFilterPreset } from "../types/saved-filter.types";
import { Bookmark, Trash2, ChevronDown, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface SavedFilterMenuProps {
  presets: SavedFilterPreset[];
  onSelectPreset: (preset: SavedFilterPreset) => void;
  onDeletePreset: (id: string) => void;
  activePresetId?: string | null;
}

export function SavedFilterMenu({
  presets,
  onSelectPreset,
  onDeletePreset,
  activePresetId,
}: SavedFilterMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (presets.length === 0) return null;

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      {/* Menu Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-xs",
          isOpen
            ? "border-primary bg-primary/10 text-primary"
            : "border-input bg-background text-foreground hover:bg-accent"
        )}
      >
        <Bookmark className="h-3.5 w-3.5 text-primary shrink-0" />
        <span>Saved Presets</span>
        <span className="rounded-full bg-primary/15 px-1.5 py-0.2 text-[10px] font-bold text-primary">
          {presets.length}
        </span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      {/* Dropdown Menu Panel */}
      {isOpen && (
        <div className="absolute left-0 mt-1.5 z-40 w-64 rounded-xl border border-border bg-card shadow-xl p-1.5 text-xs animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2.5 py-1.5 border-b border-border/60 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center justify-between">
            <span>Saved Filter Presets</span>
            <Sparkles className="h-3 w-3 text-primary" />
          </div>

          <div className="max-h-56 overflow-y-auto py-1 space-y-1">
            {presets.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <div
                  key={preset.id}
                  className={cn(
                    "group flex items-center justify-between px-2.5 py-2 rounded-lg transition-colors cursor-pointer",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "hover:bg-accent text-foreground"
                  )}
                  onClick={() => {
                    onSelectPreset(preset);
                    setIsOpen(false);
                  }}
                >
                  <div className="flex items-center gap-2 truncate pr-2">
                    {isActive ? (
                      <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5 text-muted-foreground shrink-0 group-hover:text-foreground" />
                    )}
                    <span className="truncate text-xs">{preset.name}</span>
                  </div>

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
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
