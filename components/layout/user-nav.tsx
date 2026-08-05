"use client";

import React, { useState } from "react";
import { User, LogOut, Settings, ShieldCheck, ChevronDown } from "lucide-react";

/**
 * UserNav Component
 * Displays user profile summary with a dropdown menu for quick actions.
 */
export function UserNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 rounded-lg p-1.5 text-left text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {/* Avatar Placeholder */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold border border-primary/20">
          AM
        </div>
        <div className="hidden text-left md:block">
          <p className="text-sm font-semibold leading-none text-foreground">Alex Morgan</p>
          <p className="text-xs text-muted-foreground mt-0.5">alex@crm.com</p>
        </div>
        <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200 hidden md:block" />
      </button>

      {/* Dropdown Menu Popup */}
      {isOpen && (
        <>
          {/* Backdrop click to close */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg animate-in fade-in-80 zoom-in-95">
            <div className="px-2 py-1.5 text-xs text-muted-foreground border-b border-border mb-1">
              <p className="font-semibold text-foreground">Alex Morgan</p>
              <p className="text-[11px]">Senior CRM Manager</p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors"
            >
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Profile Details</span>
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors"
            >
              <Settings className="h-4 w-4 text-muted-foreground" />
              <span>Account Settings</span>
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors"
            >
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              <span>Security & Roles</span>
            </button>

            <div className="my-1 border-t border-border" />

            <button
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors font-medium"
            >
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
