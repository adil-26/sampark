"use client";

import { useMemo, useState } from "react";
import { ListChecks, CalendarDays, Compass, FileText, StickyNote, ChevronDown, Check } from "lucide-react";
import ClockWidget from "@/components/dashboard/ClockWidget";
import StatCard from "@/components/dashboard/StatCard";
import ProjectsOverview from "@/components/dashboard/ProjectsOverview";
import InvoiceOverview from "@/components/dashboard/InvoiceOverview";
import IncomeExpenses from "@/components/dashboard/IncomeExpenses";
import TaskOverview from "@/components/dashboard/TaskOverview";
import TeamMembers from "@/components/dashboard/TeamMembers";
import TicketStatus from "@/components/dashboard/TicketStatus";
import ProjectTimeline from "@/components/dashboard/ProjectTimeline";
import EventsList from "@/components/dashboard/EventsList";
import TodoWidget from "@/components/dashboard/TodoWidget";
import AnnouncementWidget from "@/components/dashboard/AnnouncementWidget";

type DashboardRange = "today" | "last_7_days" | "last_30_days" | "this_month" | "this_year";
type DashboardVariant = "executive" | "sales" | "support" | "projects";

type VariantConfig = {
  label: string;
  openTasks: number;
  events: number;
  due: string;
};

const VARIANTS: Record<DashboardVariant, VariantConfig> = {
  executive: { label: "Executive Dashboard", openTasks: 46, events: 1, due: "$8,616.00" },
  sales: { label: "Sales Dashboard", openTasks: 39, events: 4, due: "$12,430.00" },
  support: { label: "Support Dashboard", openTasks: 52, events: 2, due: "$5,980.00" },
  projects: { label: "Project Dashboard", openTasks: 61, events: 3, due: "$9,720.00" },
};

function OpenProjectsWidget() {
  const rows = [
    { name: "Online Course Creation and Launch", pct: 0 },
    { name: "Social Media Influencer Collaboration", pct: 0 },
    { name: "Virtual Reality Experience Design", pct: 20 },
    { name: "Market Research and Analysis", pct: 27 },
    { name: "Content Writing and Blogging", pct: 29 },
  ];

  return (
    <div className="card p-4">
      <h3 className="section-title mb-3">
        <FileText size={15} className="text-[#93a1af]" /> Open Projects
      </h3>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.name}>
            <div className="mb-1 flex items-center justify-between text-sm text-[#607183]">
              <span>{row.name}</span>
              <span>{row.pct}%</span>
            </div>
            <div className="h-1.5 rounded bg-[#e7edf3]">
              <div className="h-1.5 rounded bg-[#273747]" style={{ width: `${row.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MyTasksWidget() {
  return (
    <div className="card p-4">
      <h3 className="section-title mb-3">My Tasks</h3>
      <div className="h-24 rounded border border-[var(--border)] bg-[#fafbfd]" />
    </div>
  );
}

function StickyNoteWidget() {
  return (
    <div className="card p-0">
      <h3 className="section-title border-b border-[var(--border)] px-4 py-3">
        <StickyNote size={15} className="text-[#93a1af]" /> Sticky Note (Private)
      </h3>
      <div className="min-h-[110px] bg-[#f5efaa] px-4 py-3 text-sm text-[#46586c]">My quick notes here...</div>
    </div>
  );
}

export default function DashboardPage() {
  const [range, setRange] = useState<DashboardRange>("this_month");
  const [variant, setVariant] = useState<DashboardVariant>("executive");
  const [openMenu, setOpenMenu] = useState(false);

  const current = useMemo(() => VARIANTS[variant], [variant]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="relative"
          onMouseEnter={() => setOpenMenu(true)}
          onMouseLeave={() => setOpenMenu(false)}
        >
          <button
            type="button"
            onClick={() => setOpenMenu((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-white px-3 py-2 text-sm font-medium text-[#334457]"
          >
            {current.label}
            <ChevronDown size={14} className={openMenu ? "rotate-180 transition-transform" : "transition-transform"} />
          </button>
          {openMenu ? (
            <div className="absolute z-20 mt-1 w-56 rounded border border-[var(--border)] bg-white p-1 shadow-sm">
              {(Object.keys(VARIANTS) as DashboardVariant[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setVariant(key);
                    setOpenMenu(false);
                  }}
                  className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-sm text-[#607183] hover:bg-[#f4f7fb]"
                >
                  {VARIANTS[key].label}
                  {variant === key ? <Check size={14} className="text-[#3f8cff]" /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(VARIANTS) as DashboardVariant[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setVariant(key)}
              className={`rounded px-3 py-1.5 text-sm ${
                variant === key
                  ? "bg-[#334457] text-white"
                  : "border border-[var(--border)] bg-white text-[#607183]"
              }`}
            >
              {VARIANTS[key].label.replace(" Dashboard", "")}
            </button>
          ))}
        </div>

        <div className="relative">
          <select
            value={range}
            onChange={(e) => setRange(e.target.value as DashboardRange)}
            className="appearance-none rounded border border-[var(--border)] bg-white py-2 pl-3 pr-8 text-sm text-[#607183]"
          >
            <option value="today">Today</option>
            <option value="last_7_days">Last 7 Days</option>
            <option value="last_30_days">Last 30 Days</option>
            <option value="this_month">This Month</option>
            <option value="this_year">This Year</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2 top-2.5 text-[#8fa0b1]" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <ClockWidget />
        <StatCard icon={ListChecks} value={current.openTasks} label="My open tasks" iconBgClass="bg-[#3f9df5]" />
        <StatCard icon={CalendarDays} value={current.events} label="Events today" iconBgClass="bg-[#646d81]" />
        <StatCard icon={Compass} value={current.due} label="Due" iconBgClass="bg-[#ef3d7a]" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <ProjectsOverview />
        <InvoiceOverview />
        <IncomeExpenses range={range} dashboardVariant={variant} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <TaskOverview />
        <div className="space-y-4">
          <TeamMembers />
          <AnnouncementWidget />
        </div>
        <TicketStatus range={range} dashboardVariant={variant} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.25fr_1.25fr_1.1fr]">
        <ProjectTimeline />
        <div className="space-y-4">
          <EventsList />
          <OpenProjectsWidget />
        </div>
        <TodoWidget />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
        <MyTasksWidget />
        <StickyNoteWidget />
      </div>
    </div>
  );
}
