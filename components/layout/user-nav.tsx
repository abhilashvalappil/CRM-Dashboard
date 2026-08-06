"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { User, Settings, ShieldCheck, ChevronDown } from "lucide-react";

export function UserNav() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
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
      // Small delay to allow DOM to render
      const t = setTimeout(() => firstItemRef.current?.focus(), 10);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (!isOpen) return;

      const menu = containerRef.current?.querySelector('[role="menu"]');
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
      }
    },
    [isOpen]
  );

  const router = useRouter();

  return (
    <div className="relative" ref={containerRef} onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 rounded-lg p-1.5 text-left text-sm font-medium transition-all duration-200 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="User menu"
      >
        {/* Avatar */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold border border-primary/20 transition-all duration-200 hover:border-primary/40 text-sm select-none">
          AM
        </div>
        <div className="hidden text-left md:block">
          <p className="text-sm font-semibold leading-none text-foreground">Alex Morgan</p>
          <p className="text-xs text-muted-foreground mt-0.5">alex@crm.com</p>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-muted-foreground transition-transform duration-200 hidden md:block ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu Popup */}
      {isOpen && (
        <>
          {/* Invisible backdrop to close on click */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            role="menu"
            aria-label="User account menu"
            className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl animate-in fade-in-80 zoom-in-95 duration-150"
          >
            <div className="px-2 py-2 border-b border-border mb-1.5">
              <p className="text-sm font-semibold text-foreground">Alex Morgan</p>
              <p className="text-xs text-muted-foreground mt-0.5">Senior CRM Manager</p>
            </div>

            <div className="my-1.5 border-t border-border" aria-hidden="true" />

          </div>
        </>
      )}
    </div>
  );
}
