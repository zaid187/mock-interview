import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Mic,
  Settings,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface DashboardNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
}

export const DASHBOARD_NAV: DashboardNavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Overview and stats",
  },
  {
    title: "Interviews",
    href: "/interviews",
    icon: Mic,
    description: "Manage mock interviews",
  },
  {
    title: "Feedback",
    href: "/feedback",
    icon: MessageSquare,
    description: "Review AI feedback",
  },
  {
    title: "Billing",
    href: "/billing",
    icon: CreditCard,
    description: "Subscription & plans",
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
    description: "Account & usage",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Preferences",
  },
];

export const SUBSCRIPTION_LABELS = {
  free: "Free",
  pro: "Pro",
  pro_badge: "Most Popular",
  enterprise: "Enterprise",
} as const;

export const STATUS_LABELS: Record<string, string> = {
  draft: "Draft",
  generating: "Generating",
  ready: "Ready",
  in_progress: "In Progress",
  completed: "Completed",
  failed: "Failed",
};

export const STATUS_COLORS: Record<string, string> = {
  draft: "bg-muted text-muted-foreground",
  generating: "bg-blue-500/10 text-blue-500",
  ready: "bg-emerald-500/10 text-emerald-500",
  in_progress: "bg-amber-500/10 text-amber-500",
  completed: "bg-primary/10 text-primary",
  failed: "bg-destructive/10 text-destructive",
};

export const DIFFICULTY_COLORS: Record<string, string> = {
  easy: "bg-emerald-500/10 text-emerald-500",
  medium: "bg-amber-500/10 text-amber-500",
  hard: "bg-red-500/10 text-red-500",
};
