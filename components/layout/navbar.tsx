"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell } from "lucide-react";
import { UserNav } from "@/components/layout/user-nav";

interface NavbarProps {
  onMobileMenuOpen?: () => void;
}

export function Navbar({ onMobileMenuOpen }: NavbarProps) {
  const pathname = usePathname();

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
          className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Open navigation menu"
          aria-expanded={false}
          aria-controls="mobile-sidebar"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base font-semibold text-foreground md:text-lg truncate">
            {getPageTitle()}
          </h1>
          <p className="text-xs text-muted-foreground hidden sm:block truncate">
            Apex CRM Dashboard &amp; System Management
          </p>
        </div>
      </div>
      {/* Right Section: Actions & User Nav */}
      <div className="flex items-center gap-3">

        <div className="h-5 w-px bg-border hidden sm:block" aria-hidden="true" />

        {/* User Profile Dropdown */}
        <UserNav />
      </div>
    </header>
  );
}
