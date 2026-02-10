"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Tag } from "lucide-react";

interface CalendarEvent {
    title: string;
    color: string;
    startDay: number;
    endDay?: number;
    icon?: string;
}

const eventsData: CalendarEvent[] = [
    { title: "Sustainability Symposium", color: "#4e73df", startDay: 3, icon: "📋" },
    { title: "Meeting with John Smith", color: "#e74a3b", startDay: 9, icon: "📌" },
    { title: "Company Anniversary C...", color: "#f6c23e", startDay: 10, endDay: 11, icon: "🎉" },
    { title: "nirva", color: "#1cc88a", startDay: 10, endDay: 28, icon: "📌" },
    { title: "Industry Panel Discussion", color: "#36b9cc", startDay: 20, endDay: 21, icon: "🔒" },
    { title: "Leadership Summit", color: "#e74a3b", startDay: 24, endDay: 25, icon: "🔒" },
    { title: "Cultural Diversity Sympo...", color: "#9b59b6", startDay: 25, icon: "📋" },
    { title: "Work-Life Balance Works...", color: "#4e73df", startDay: 1, icon: "📋" },
    { title: "Networking Mixer", color: "#1cc88a", startDay: 2, icon: "📋" },
    { title: "Influencer Marketing Su...", color: "#f6c23e", startDay: 3, icon: "📋" },
    { title: "Job Training Fair", color: "#e74a3b", startDay: 4, icon: "📋" },
    { title: "Vendor Meet and Greet", color: "#36b9cc", startDay: 3, icon: "📋" },
    { title: "Women in Leadership Fo...", color: "#9b59b6", startDay: 6, icon: "🔒" },
    { title: "Sales Training Workshop", color: "#1cc88a", startDay: 7, icon: "📋" },
    { title: "Customer Appreciation D...", color: "#f6c23e", startDay: 7, icon: "📋" },
    { title: "Health and Wellness Fair", color: "#e74a3b", startDay: 9, icon: "📋" },
];

function getDaysInMonth(year: number, month: number) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
    return new Date(year, month, 1).getDay();
}

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function EventsPage() {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1)); // February 2026
    const [view, setView] = useState<"month" | "week" | "day" | "list">("month");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const prevMonth = () => setCurrentDate(new Date(year, month - 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1));
    const goToday = () => setCurrentDate(new Date());

    // Build calendar grid
    const calendarDays: (number | null)[] = [];
    // Add empty cells for days before the first of the month
    for (let i = 0; i < firstDay; i++) {
        calendarDays.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        calendarDays.push(i);
    }
    // Fill remaining cells
    while (calendarDays.length % 7 !== 0) {
        calendarDays.push(null);
    }

    const weeks: (number | null)[][] = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
        weeks.push(calendarDays.slice(i, i + 7));
    }

    const getEventsForDay = (day: number) => {
        return eventsData.filter(
            (e) =>
                (e.startDay === day) ||
                (e.endDay && day > e.startDay && day <= e.endDay)
        );
    };

    return (
        <div className="card animate-fade-in-up">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-dark)]">Event calendar</h2>
                <div className="flex items-center gap-3">
                    <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-[var(--text-muted)] focus:outline-none">
                        <option>- Event label -</option>
                    </select>
                    <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-[var(--text-muted)] focus:outline-none">
                        <option>Event type</option>
                    </select>
                    <button className="text-sm text-[var(--text-muted)] flex items-center gap-1 hover:text-[var(--primary)] transition-colors">
                        <Tag size={14} /> Manage labels
                    </button>
                    <button className="text-sm bg-[var(--primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--primary-dark)] transition-colors flex items-center gap-1">
                        <Plus size={14} /> Add event
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <button
                        onClick={prevMonth}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <ChevronLeft size={18} className="text-[var(--text-muted)]" />
                    </button>
                    <button
                        onClick={nextMonth}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <ChevronRight size={18} className="text-[var(--text-muted)]" />
                    </button>
                    <button
                        onClick={goToday}
                        className="text-sm text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors ml-2"
                    >
                        today
                    </button>
                </div>

                <h3 className="text-lg font-semibold text-[var(--text-dark)]">
                    {monthNames[month]} {year}
                </h3>

                <div className="flex items-center gap-1">
                    {(["month", "week", "day", "list"] as const).map((v) => (
                        <button
                            key={v}
                            onClick={() => setView(v)}
                            className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${view === v
                                    ? "bg-[var(--primary)] text-white"
                                    : "text-[var(--text-muted)] hover:bg-gray-100"
                                }`}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="border border-gray-200 rounded-xl overflow-hidden">
                {/* Day headers */}
                <div className="grid grid-cols-7 bg-gray-50">
                    {dayNames.map((day) => (
                        <div
                            key={day}
                            className="px-3 py-3 text-sm font-semibold text-[var(--text-dark)] text-center border-b border-gray-200"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Weeks */}
                {weeks.map((week, wi) => (
                    <div key={wi} className="grid grid-cols-7">
                        {week.map((day, di) => {
                            const dayEvents = day ? getEventsForDay(day) : [];
                            const isToday =
                                day === new Date().getDate() &&
                                month === new Date().getMonth() &&
                                year === new Date().getFullYear();

                            return (
                                <div
                                    key={di}
                                    className={`min-h-[110px] border-b border-r border-gray-100 p-1.5 transition-colors hover:bg-blue-50/50 ${!day ? "bg-gray-50/50" : ""
                                        }`}
                                >
                                    {day && (
                                        <>
                                            <div className="flex justify-end mb-1">
                                                <span
                                                    className={`text-sm w-7 h-7 flex items-center justify-center rounded-full ${isToday
                                                            ? "bg-[var(--primary)] text-white font-bold"
                                                            : "text-[var(--text-muted)]"
                                                        }`}
                                                >
                                                    {day}
                                                </span>
                                            </div>
                                            <div className="space-y-0.5">
                                                {dayEvents.slice(0, 3).map((event, ei) => (
                                                    <div
                                                        key={ei}
                                                        className="text-xs text-white px-1.5 py-0.5 rounded truncate cursor-pointer hover:opacity-80 transition-opacity"
                                                        style={{ backgroundColor: event.color }}
                                                        title={event.title}
                                                    >
                                                        {event.icon} {event.title}
                                                    </div>
                                                ))}
                                                {dayEvents.length > 3 && (
                                                    <div className="text-xs text-[var(--primary)] cursor-pointer hover:underline">
                                                        +{dayEvents.length - 3} more
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}
