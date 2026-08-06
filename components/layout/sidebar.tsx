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
        <div className="flex h-14 items-center justify-between px-2 border-b border-sidebar-border/60 pb-3 mb-5">
          <Link href="/dashboard" className="flex items-center gap-3 group" aria-label="NexusCRM home">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-sm transition-all duration-200 group-hover:scale-105 group-hover:shadow-md">
              <Layers className="h-5 w-5" aria-hidden="true" />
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
              className="md:hidden rounded-lg p-1.5 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Navigation Group Links */}
        <nav aria-label="Main navigation" className="space-y-6 overflow-y-auto">
          {sidebarNavGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-1">
              <h3 className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                {group.groupLabel}
              </h3>
              <ul className="space-y-0.5" role="list">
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
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "relative flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ease-in-out group",
                          isActive
                            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        )}
                      >
                        {/* Active left-border indicator */}
                        {isActive && (
                          <span
                            className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-sidebar-primary-foreground/60"
                            aria-hidden="true"
                          />
                        )}

                        <div className="flex items-center gap-3">
                          <Icon
                            aria-hidden="true"
                            className={cn(
                              "h-4 w-4 shrink-0 transition-all duration-200",
                              isActive
                                ? "text-sidebar-primary-foreground"
                                : "text-muted-foreground group-hover:scale-110"
                            )}
                          />
                          <span>{item.title}</span>
                        </div>

                        {item.badge && (
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors",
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
        <div className="rounded-xl bg-sidebar-accent/50 p-3.5 text-xs border border-sidebar-border">
          <p className="font-semibold text-sidebar-foreground">Need Assistance?</p>
          <p className="text-muted-foreground mt-1 leading-relaxed">Explore CRM documentation or contact support.</p>
          <a
            href="#help"
            className="mt-2.5 inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-2 transition-colors duration-200"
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
      <aside className="hidden md:flex h-screen w-64 flex-col fixed inset-y-0 left-0 z-30" aria-label="Application sidebar">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300"
            onClick={onMobileClose}
            aria-hidden="true"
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
