"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell } from "lucide-react";
import { UserNav } from "@/components/layout/user-nav";

interface NavbarProps {
  /**
   * Callback to open mobile sidebar drawer
   */
  onMobileMenuOpen?: () => void;
}

/**
 * Navbar Component
 * Header navigation bar featuring responsive mobile toggle, search bar placeholder,
 * notifications bell indicator, and user navigation profile menu.
 */
export function Navbar({ onMobileMenuOpen }: NavbarProps) {
  const pathname = usePathname();

  // Helper to format pathname into a human-readable title
  const getPageTitle = () => {
    if (pathname === "/dashboard" || pathname === "/") return "Dashboard Overview";
    const segment = pathname.split("/").pop() || "Dashboard";
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-6">
      {/* Left Section: Mobile Menu Button & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMobileMenuOpen}
          className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Open mobile menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base font-semibold text-foreground md:text-lg truncate">
            {getPageTitle()}
          </h1>
          <p className="text-xs text-muted-foreground hidden sm:block truncate">
            Apex CRM Dashboard & System Management
          </p>
        </div>
      </div>

      {/* Middle Section: Search Input Placeholder */}
      <div className="hidden max-w-md flex-1 px-8 md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search customers, deals, tasks (⌘K)..."
            className="h-9 w-full rounded-lg border border-input bg-muted/40 pl-9 pr-4 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:bg-background focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all"
            readOnly
          />
        </div>
      </div>

      {/* Right Section: Actions & User Nav */}
      <div className="flex items-center gap-3">
        {/* Notifications Icon Button */}
        <button
          className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="View notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
        </button>

        <div className="h-5 w-px bg-border hidden sm:block" />

        {/* User Profile Dropdown */}
        <UserNav />
      </div>
    </header>
  );
}
