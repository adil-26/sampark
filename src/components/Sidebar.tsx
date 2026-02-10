"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  FolderKanban,
  CheckSquare,
  Target,
  CreditCard,
  ShoppingCart,
  FileText,
  FileBarChart,
  StickyNote,
  MessageSquare,
  UsersRound,
  Ticket,
  BookOpen,
  FolderOpen,
  DollarSign,
  BarChart3,
  Settings,
  ChevronDown,
  CircleDot
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Events", href: "/events", icon: CalendarDays },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
  { label: "Leads", href: "/leads", icon: Target },
  { label: "Subscriptions", href: "/subscriptions", icon: CreditCard },
  {
    label: "Sales",
    href: "#",
    icon: ShoppingCart,
    children: [
      { label: "Invoices", href: "/sales/invoices" },
      { label: "Payments", href: "/sales/payments" },
    ],
  },
  { label: "Estimates", href: "/estimates", icon: FileText },
  { label: "Proposals", href: "/proposals", icon: FileBarChart },
  { label: "Notes", href: "/notes", icon: StickyNote },
  { label: "Messages", href: "/messages", icon: MessageSquare },
  {
    label: "Team",
    href: "#",
    icon: UsersRound,
    children: [
      { label: "Members", href: "/team/members" },
      { label: "Attendance", href: "/team/attendance" },
    ],
  },
  { label: "Tickets", href: "/tickets", icon: Ticket, badge: 20 },
  { label: "Knowledge base", href: "/knowledge", icon: BookOpen },
  { label: "Files", href: "/files", icon: FolderOpen },
  { label: "Expenses", href: "/expenses", icon: DollarSign },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((i) => i !== label)
        : [...prev, label]
    );
  };

  return (
    <aside
      style={{ width: "var(--sidebar-width)" }}
      className="fixed left-0 top-[var(--topbar-height)] bottom-0 bg-white border-r border-[#e3e6f0] overflow-y-auto z-40"
    >
      <nav className="py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href) && item.href !== "#");
          const isExpanded = expandedItems.includes(item.label);
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.label}>
              {hasChildren ? (
                <div>
                  <button
                    onClick={() => toggleExpand(item.label)}
                    className={`sidebar-link w-full text-left ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={16} />
                    <span className="flex-1">{item.label}</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="bg-[#f8f9fc] py-2">
                      {item.children!.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block pl-11 py-2 text-[0.8rem] text-gray-500 hover:text-[var(--primary)] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-[#4e73df] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  {item.label === "Sales" || item.label === "Team" ? (
                    <ChevronDown size={12} className="ml-auto text-gray-400" />
                  ) : null}
                </Link>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
