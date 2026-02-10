"use client";

import { ListChecks, CalendarDays, AlertCircle } from "lucide-react";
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

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      {/* Top stat cards row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" style={{ animationDelay: "0.1s" }}>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
          <ClockWidget />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <StatCard
            icon={ListChecks}
            value={50}
            label="My open tasks"
            color="#4e73df"
            bgGradient="bg-gradient-to-br from-blue-500 to-blue-600"
          />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          <StatCard
            icon={CalendarDays}
            value={1}
            label="Events today"
            color="#1cc88a"
            bgGradient="bg-gradient-to-br from-green-500 to-green-600"
          />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <StatCard
            icon={AlertCircle}
            value="$6,396.00"
            label="Due"
            color="#e74a3b"
            bgGradient="bg-gradient-to-br from-red-400 to-red-500"
          />
        </div>
      </div>

      {/* Middle row - Projects, Invoice, Income */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
          <ProjectsOverview />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <InvoiceOverview />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
          <IncomeExpenses />
        </div>
      </div>

      {/* Tasks, Team, Tickets row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <TaskOverview />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
          <TeamMembers />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <TicketStatus />
        </div>
      </div>

      {/* Announcement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <AnnouncementWidget />
        </div>
      </div>

      {/* Bottom row - Timeline, Events, Todo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="animate-fade-in-up" style={{ animationDelay: "0.55s" }}>
          <ProjectTimeline />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <EventsList />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: "0.65s" }}>
          <TodoWidget />
        </div>
      </div>
    </div>
  );
}
