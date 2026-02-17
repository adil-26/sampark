"use client";

import { PlusCircle, Upload, Tag, Search } from "lucide-react";

type Project = {
  id: number;
  title: string;
  client: string;
  price: string;
  startDate: string;
  deadline: string;
  progress: number;
  status: "Open" | "Completed";
  tag?: { label: string; className: string };
};

const projects: Project[] = [
  { id: 17, title: "WordPress Plugin Development", client: "-", price: "-", startDate: "21-12-2025", deadline: "08-02-2026", progress: 30, status: "Open", tag: { label: "Urgent", className: "bg-[#d89cf2] text-white" } },
  { id: 19, title: "Website Maintenance and Updates", client: "Birdie Erdman", price: "$3,500.00", startDate: "08-01-2026", deadline: "12-02-2026", progress: 20, status: "Open", tag: { label: "Urgent", className: "bg-[#d89cf2] text-white" } },
  { id: 28, title: "Virtual Reality Experience Design", client: "-", price: "-", startDate: "12-02-2026", deadline: "19-02-2026", progress: 20, status: "Open", tag: { label: "On track", className: "bg-[#8ed065] text-white" } },
  { id: 6, title: "Video Animation and Editing", client: "Kevin Johnston", price: "-", startDate: "17-02-2026", deadline: "08-09-2023", progress: 100, status: "Completed" },
  { id: 8, title: "UI/UX Design for Web App", client: "Howard Halvorson", price: "-", startDate: "10-01-2026", deadline: "23-03-2026", progress: 35, status: "Open", tag: { label: "On track", className: "bg-[#8ed065] text-white" } },
  { id: 10, title: "Software Development for CRM", client: "Adrain Ondricka", price: "$1,000.00", startDate: "01-02-2026", deadline: "08-03-2026", progress: 100, status: "Completed" },
  { id: 3, title: "Social Media Marketing Campaign", client: "Fritsch, Okuneva and Armstrong", price: "-", startDate: "05-01-2026", deadline: "09-02-2026", progress: 100, status: "Completed" },
  { id: 13, title: "Social Media Influencer Collaboration", client: "Alta Cassin", price: "$2,500.00", startDate: "21-02-2026", deadline: "02-09-2023", progress: 5, status: "Open", tag: { label: "Upcoming", className: "bg-[#f2bb59] text-white" } },
  { id: 29, title: "Social Media Content Calendar", client: "Adrain Ondricka", price: "$4,000.00", startDate: "15-02-2026", deadline: "04-10-2023", progress: 100, status: "Completed" },
  { id: 7, title: "SEO Optimization Strategy", client: "Abshire-Swaniawski", price: "$4,000.00", startDate: "20-12-2025", deadline: "14-02-2026", progress: 35, status: "Open", tag: { label: "Urgent", className: "bg-[#d89cf2] text-white" } },
];

export default function ProjectsTable() {
  return (
    <div className="card p-3">
      <div className="mb-3 flex items-center justify-between">
        <h1 className="section-title text-[28px]">Projects</h1>
        <div className="flex gap-2 text-sm">
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Tag size={14} />Manage labels</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Upload size={14} />Import projects</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><PlusCircle size={14} />Add project</button>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm text-[#607183]">
        <div className="flex items-center gap-2">
          <button className="rounded border border-[var(--border)] px-3 py-1">Filters</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">All projects</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">Completed</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">High Priority</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">Open projects</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">Upcoming</button>
        </div>

        <div className="flex items-center gap-3">
          <button>Excel</button>
          <button>Print</button>
          <div className="relative">
            <Search size={14} className="absolute left-2 top-2 text-[#93a2b4]" />
            <input className="rounded border border-[var(--border)] py-1.5 pl-7 pr-3" placeholder="Search" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-t border-[var(--border)]">
          <thead>
            <tr>
              <th className="table-head py-2 text-left">ID</th>
              <th className="table-head py-2 text-left">Title</th>
              <th className="table-head py-2 text-left">Client</th>
              <th className="table-head py-2 text-left">Price</th>
              <th className="table-head py-2 text-left">Start date</th>
              <th className="table-head py-2 text-left">Deadline</th>
              <th className="table-head py-2 text-left">Progress</th>
              <th className="table-head py-2 text-left">Status</th>
              <th className="table-head py-2" />
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-t border-[var(--border)]">
                <td className="table-cell py-2">{project.id}</td>
                <td className="table-cell py-2">
                  <div>
                    <p>{project.title}</p>
                    {project.tag ? <span className={`mt-1 inline-block rounded px-2 py-0.5 text-[11px] ${project.tag.className}`}>{project.tag.label}</span> : null}
                  </div>
                </td>
                <td className="table-cell py-2">{project.client}</td>
                <td className="table-cell py-2">{project.price}</td>
                <td className="table-cell py-2">{project.startDate}</td>
                <td className={`table-cell py-2 ${project.status === "Open" ? "text-[#ef4d6d]" : ""}`}>{project.deadline}</td>
                <td className="table-cell py-2">
                  <div className="h-2 w-24 rounded bg-[#e7edf3]">
                    <div className={`h-2 rounded ${project.status === "Completed" ? "bg-[#20b683]" : "bg-[#253445]"}`} style={{ width: `${project.progress}%` }} />
                  </div>
                </td>
                <td className="table-cell py-2">{project.status}</td>
                <td className="py-2 text-right text-[#9ba9b8]">o o x</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-[#718194]">
        <div className="flex items-center gap-2">
          <select className="rounded border border-[var(--border)] px-2 py-1">
            <option>10</option>
          </select>
          <span>1-10 / 30</span>
        </div>
        <div className="flex items-center gap-3">
          <button>{"<"}</button>
          <button className="rounded border border-[var(--border)] px-2">1</button>
          <button>2</button>
          <button>3</button>
          <button>{">"}</button>
        </div>
      </div>
    </div>
  );
}
