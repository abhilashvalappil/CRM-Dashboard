"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";

/**
 * DashboardLayout Component
 * Master layout shell for all protected CRM dashboard pages.
 * Handles responsive sidebar drawer toggles and content layout positioning.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Sidebar Component (Desktop persistent + Mobile overlay) */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area (Offset by sidebar width on desktop) */}
      <div className="flex flex-1 flex-col md:pl-64 w-full min-h-screen transition-all">
        {/* Top Navbar */}
        <Navbar onMobileMenuOpen={() => setMobileSidebarOpen(true)} />

        {/* Main Page Slot */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-muted/20">
          {children}
        </main>
      </div>
    </div>
  );
}
