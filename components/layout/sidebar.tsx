"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarNavGroups } from "@/constants/nav-config";
import { cn } from "@/lib/utils";
import { Layers, X } from "lucide-react";

interface SidebarProps {
  /**
   * Optional mobile open state to trigger overlay sheet on smaller screens
   */
  mobileOpen?: boolean;
  /**
   * Callback to close mobile overlay sheet
   */
  onMobileClose?: () => void;
}

/**
 * Sidebar Component
 * Modular CRM dashboard sidebar. Supports both persistent desktop layout
 * and mobile drawer view with active path indicator.
 */
export function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const sidebarContent = (
    <div className="flex h-full w-full flex-col justify-between bg-sidebar border-r border-sidebar-border text-sidebar-foreground p-4">
      {/* Brand Logo & Header */}
      <div>
        <div className="flex h-14 items-center justify-between px-2 border-b border-sidebar-border/60 pb-3 mb-4">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-sm transition-transform group-hover:scale-105">
              <Layers className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-sidebar-foreground">
                Nexus<span className="text-primary">CRM</span>
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                Enterprise
              </span>
            </div>
          </Link>

          {/* Close button visible only on mobile */}
          {onMobileClose && (
            <button
              onClick={onMobileClose}
              className="md:hidden rounded-lg p-1.5 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation Group Links */}
        <nav className="space-y-6 overflow-y-auto">
          {sidebarNavGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-1.5">
              <h3 className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                {group.groupLabel}
              </h3>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/dashboard" && pathname.startsWith(item.href));

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onMobileClose}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 group",
                          isActive
                            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            className={cn(
                              "h-4 w-4 transition-transform group-hover:scale-110",
                              isActive ? "text-sidebar-primary-foreground" : "text-muted-foreground"
                            )}
                          />
                          <span>{item.title}</span>
                        </div>

                        {item.badge && (
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                              isActive
                                ? "bg-sidebar-primary-foreground/20 text-sidebar-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Info Card */}
      <div className="pt-4 border-t border-sidebar-border/60">
        <div className="rounded-xl bg-sidebar-accent/50 p-3 text-xs border border-sidebar-border">
          <p className="font-semibold text-sidebar-foreground">Need Assistance?</p>
          <p className="text-muted-foreground mt-0.5">Explore CRM documentation or contact support.</p>
          <a
            href="#help"
            className="mt-2 inline-block font-medium text-primary hover:underline"
          >
            Documentation &rarr;
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden md:flex h-screen w-64 flex-col fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
            onClick={onMobileClose}
          />
          {/* Drawer content */}
          <div className="fixed inset-y-0 left-0 w-72 max-w-[80vw] bg-sidebar shadow-2xl transition-transform animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
