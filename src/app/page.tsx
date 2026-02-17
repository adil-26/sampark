"use client";

import { ListChecks, CalendarDays, Compass, FileText, StickyNote } from "lucide-react";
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
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <ClockWidget />
        <StatCard icon={ListChecks} value={46} label="My open tasks" iconBgClass="bg-[#3f9df5]" />
        <StatCard icon={CalendarDays} value={1} label="Events today" iconBgClass="bg-[#646d81]" />
        <StatCard icon={Compass} value="$8,616.00" label="Due" iconBgClass="bg-[#ef3d7a]" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <ProjectsOverview />
        <InvoiceOverview />
        <IncomeExpenses />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <TaskOverview />
        <div className="space-y-4">
          <TeamMembers />
          <AnnouncementWidget />
        </div>
        <TicketStatus />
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
