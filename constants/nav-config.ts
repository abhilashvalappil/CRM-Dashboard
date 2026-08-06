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
    ],
  },
  {
    groupLabel: "CRM Workspace",
    items: [
      {
        title: "Customers",
        href: "/customers",
        icon: Users,
        // badge: "128",
      },
    ],
  },
  
];
