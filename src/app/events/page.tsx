"use client";

import { ChevronLeft, ChevronRight, PlusCircle, Tag } from "lucide-react";

const weeks: Array<Array<{ day?: number; events?: Array<{ title: string; color: string }> }>> = [
  [
    { day: 1 },
    { day: 2 },
    { day: 3 },
    { day: 4 },
    { day: 5 },
    { day: 6, events: [{ title: "Employee Health Screening", color: "#1fc2bd" }] },
    { day: 7 },
  ],
  [
    { day: 8, events: [{ title: "Client Advisory Board Meeting", color: "#b21dbf" }, { title: "Press Conference", color: "#a8b8c3" }] },
    { day: 9 },
    { day: 10 },
    { day: 11, events: [{ title: "Sustainability Symposium", color: "#c591f4" }] },
    { day: 12 },
    { day: 13 },
    { day: 14 },
  ],
  [
    { day: 15 },
    { day: 16 },
    { day: 17, events: [{ title: "Meeting with John Smith", color: "#ef533f" }] },
    { day: 18, events: [{ title: "Company Anniversary Celebration", color: "#77c54b" }] },
    { day: 19 },
    { day: 20 },
    { day: 21 },
  ],
  [
    { day: 22, events: [{ title: "Industry Panel Discussion", color: "#2f98d6" }] },
    { day: 23 },
    { day: 24 },
    { day: 25 },
    { day: 26 },
    { day: 27 },
    { day: 28 },
  ],
];

export default function EventsPage() {
  return (
    <div className="card p-3">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="section-title text-[26px]">Event calendar</h2>
        <div className="flex items-center gap-2 text-sm">
          <select className="rounded border border-[var(--border)] px-3 py-1.5 text-[#708093]">
            <option>- Event label -</option>
          </select>
          <select className="rounded border border-[var(--border)] px-3 py-1.5 text-[#708093]">
            <option>Event type</option>
          </select>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#5e7184]">
            <Tag size={14} /> Manage labels
          </button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#5e7184]">
            <PlusCircle size={14} /> Add event
          </button>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="rounded border border-[var(--border)] p-1.5"><ChevronLeft size={14} /></button>
          <button className="rounded border border-[var(--border)] p-1.5"><ChevronRight size={14} /></button>
          <button className="rounded border border-[var(--border)] px-2 py-1 text-sm text-[#8091a3]">today</button>
        </div>
        <h3 className="text-4xl font-semibold text-[#445669]">February 2026</h3>
        <div className="flex gap-1 text-sm">
          <button className="rounded border border-[var(--border)] px-2 py-1 text-[#627488]">month</button>
          <button className="rounded border border-[var(--border)] px-2 py-1 text-[#627488]">week</button>
          <button className="rounded border border-[var(--border)] px-2 py-1 text-[#627488]">day</button>
          <button className="rounded border border-[var(--border)] px-2 py-1 text-[#627488]">list</button>
        </div>
      </div>

      <div className="grid grid-cols-7 border border-[var(--border)] text-center text-[15px] font-semibold text-[#66788b]">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="border-b border-r border-[var(--border)] py-2 last:border-r-0">{day}</div>
        ))}

        {weeks.flatMap((week, wi) =>
          week.map((cell, ci) => (
            <div key={`${wi}-${ci}`} className="h-40 border-r border-t border-[var(--border)] p-1 text-left last:border-r-0">
              {cell.day ? <p className="text-right text-sm text-[#738295]">{cell.day}</p> : null}
              <div className="space-y-1">
                {cell.events?.map((evt) => (
                  <div key={evt.title} className="truncate rounded px-1 py-0.5 text-sm text-white" style={{ backgroundColor: evt.color }}>
                    {evt.title}
                  </div>
                ))}
              </div>
            </div>
          )),
        )}
      </div>
    </div>
  );
}
