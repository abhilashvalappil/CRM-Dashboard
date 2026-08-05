import {
  LayoutDashboard,
  Users,
  Briefcase,
  UserCheck,
  CheckSquare,
  BarChart3,
  Settings,
  LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  shortcut?: string;
}

export interface NavGroup {
  groupLabel: string;
  items: NavItem[];
}

/**
 * Navigation configuration for the CRM Dashboard sidebar.
 * Groups links into logical sections (Main, CRM Pipeline, System).
 */
export const sidebarNavGroups: NavGroup[] = [
  {
    groupLabel: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
      },
    ],
  },
  {
    groupLabel: "CRM Workspace",
    items: [
      {
        title: "Customers",
        href: "/customers",
        icon: Users,
        badge: "128",
      },
      {
        title: "Deals",
        href: "/deals",
        icon: Briefcase,
        badge: "14",
      },
      {
        title: "Leads",
        href: "/leads",
        icon: UserCheck,
      },
      {
        title: "Tasks",
        href: "/tasks",
        icon: CheckSquare,
        badge: "5",
      },
    ],
  },
  {
    groupLabel: "System",
    items: [
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
];
