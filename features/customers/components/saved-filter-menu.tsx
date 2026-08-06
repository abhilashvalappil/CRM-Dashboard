"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLElement>(null);

  // Close dropdown menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Focus first menu item when opened
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => {
        const menu = menuRef.current?.querySelector('[role="menu"]');
        if (menu) {
          const first = menu.querySelector<HTMLElement>('[role="menuitem"]');
          first?.focus();
        }
      }, 50);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Keyboard navigation handler
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (!isOpen) return;

      const menu = menuRef.current?.querySelector('[role="menu"]');
      if (!menu) return;
      const items = Array.from(
        menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])')
      );
      const currentIdx = items.indexOf(document.activeElement as HTMLElement);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(currentIdx + 1) % items.length]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(currentIdx - 1 + items.length) % items.length]?.focus();
      } else if (e.key === "Tab") {
        setIsOpen(false);
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1]?.focus();
      }
    },
    [isOpen]
  );

  if (presets.length === 0) return null;

  return (
    <div
      className="relative inline-block text-left"
      ref={menuRef}
      onKeyDown={handleKeyDown}
    >
      {/* Menu Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Saved filter presets, ${presets.length} saved`}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shadow-sm",
          isOpen
            ? "border-primary bg-primary/10 text-primary"
            : "border-input bg-background text-foreground hover:bg-accent hover:border-ring/30"
        )}
      >
        <Bookmark aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
        <span>Saved Presets</span>
        <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold text-primary" aria-hidden="true">
          {presets.length}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown Menu Panel */}
      {isOpen && (
        <>
          {/* Invisible backdrop */}
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            role="menu"
            aria-label="Saved filter presets"
            className="absolute left-0 mt-1.5 z-40 w-64 rounded-xl border border-border bg-card shadow-xl p-1.5 text-xs animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Menu Header */}
            <div className="px-2.5 py-1.5 border-b border-border/60 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center justify-between mb-1">
              <span>Saved Filter Presets</span>
              <Sparkles aria-hidden="true" className="h-3 w-3 text-primary" />
            </div>

            <div className="max-h-56 overflow-y-auto py-0.5 space-y-0.5">
              {presets.map((preset, idx) => {
                const isActive = activePresetId === preset.id;
                return (
                  <div
                    key={preset.id}
                    role="menuitem"
                    tabIndex={0}
                    ref={idx === 0 ? (firstItemRef as React.RefObject<HTMLDivElement>) : undefined}
                    className={cn(
                      "group flex items-center justify-between px-2.5 py-2 rounded-lg transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "hover:bg-accent text-foreground"
                    )}
                    onClick={() => {
                      onSelectPreset(preset);
                      setIsOpen(false);
                      triggerRef.current?.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectPreset(preset);
                        setIsOpen(false);
                        triggerRef.current?.focus();
                      }
                    }}
                    aria-label={`Apply filter preset: ${preset.name}${isActive ? " (currently active)" : ""}`}
                  >
                    <div className="flex items-center gap-2 truncate pr-2 min-w-0">
                      {isActive ? (
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-primary shrink-0" />
                      ) : (
                        <Bookmark aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground shrink-0 group-hover:text-foreground transition-colors" />
                      )}
                      <span className="truncate text-xs">{preset.name}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePreset(preset.id);
                      }}
                      onKeyDown={(e) => e.stopPropagation()}
                      className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive/40"
                      aria-label={`Delete preset: ${preset.name}`}
                      title="Delete preset"
                    >
                      <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
