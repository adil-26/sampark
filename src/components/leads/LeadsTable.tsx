"use client";

import Image from "next/image";
import { Search, Filter, PlusCircle, Tag, Upload } from "lucide-react";

type Lead = {
  name: string;
  contact: string;
  phone: string;
  owner: string;
  createdAt: string;
  status: { label: string; className: string };
  label?: { label: string; className: string };
};

const leads: Lead[] = [
  { name: "Rice-Wolf", contact: "Luciano Schaefer", phone: "+1 (978) 734-9460\n(520) 897-7509", owner: "Sara Ann", createdAt: "16-02-2026 12:00:00 am", status: { label: "Lost", className: "bg-[#ef4d6d] text-white" } },
  { name: "Casper-Altenwerth", contact: "Reid Wisoky", phone: "(657) 269-5760\n(928) 697-8440", owner: "smapark", createdAt: "15-02-2026 12:00:00 am", status: { label: "New", className: "bg-[#f1b61f] text-white" } },
  { name: "Schaefer, Bayer and Balistreri", contact: "Shaylee Lockman", phone: "+1-713-354-9763\n+1-270-363-1611", owner: "Richard Gray", createdAt: "15-02-2026 12:00:00 am", status: { label: "Negotiation", className: "bg-[#c696ef] text-white" } },
  { name: "Sandra Waters", contact: "Sandra Waters", phone: "(580) 287-2884\n+17796269247", owner: "Richard Gray", createdAt: "15-02-2026 12:00:00 am", status: { label: "Negotiation", className: "bg-[#c696ef] text-white" } },
  { name: "Abshire-Armstrong", contact: "Sterling Kertzmann", phone: "1-559-274-0851\n+1.720.644.3711", owner: "Sara Ann", createdAt: "14-02-2026 12:00:00 am", status: { label: "Discussion", className: "bg-[#28c3bf] text-white" }, label: { label: "Call this week", className: "bg-[#b62dc1] text-white" } },
  { name: "Thiel, Batz and Homenick", contact: "Maci Adams", phone: "1-219-687-1393\n1-641-756-4100", owner: "smapark", createdAt: "14-02-2026 12:00:00 am", status: { label: "Qualified", className: "bg-[#3ca0db] text-white" } },
  { name: "Catalina Kozey", contact: "Catalina Kozey", phone: "1-724-255-9814\n(956) 835-0809", owner: "Michael Wood", createdAt: "14-02-2026 12:00:00 am", status: { label: "New", className: "bg-[#f1b61f] text-white" } },
  { name: "Rosemary Muller", contact: "Rosemary Muller", phone: "+1-689-520-5081\n+1-458-615-9110", owner: "Mark Thomas", createdAt: "12-02-2026 12:00:00 am", status: { label: "Discussion", className: "bg-[#28c3bf] text-white" } },
  { name: "McLaughlin LLC", contact: "Zane Schmeler", phone: "+1 (714) 757-4255\n352-265-1100", owner: "Sara Ann", createdAt: "12-02-2026 12:00:00 am", status: { label: "New", className: "bg-[#f1b61f] text-white" } },
  { name: "Lynch-Quigley", contact: "Grayce Skiles", phone: "+18609858853\n(423) 472-0784", owner: "smapark", createdAt: "12-02-2026 12:00:00 am", status: { label: "Won", className: "bg-[#79c64b] text-white" } },
];

export default function LeadsTable() {
  return (
    <div className="card p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <button className="border-b-2 border-[#334457] pb-1 font-semibold text-[#334457]">Leads</button>
          <button className="text-[#6b7c8f]">Kanban</button>
        </div>
        <div className="flex gap-2 text-sm">
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Tag size={14} />Manage labels</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Upload size={14} />Import leads</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><PlusCircle size={14} />Add lead</button>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm text-[#607183]">
        <div className="flex items-center gap-2">
          <button className="rounded border border-[var(--border)] px-3 py-1"><Filter size={14} className="inline" /> Filters</button>
          <button className="rounded border border-[var(--border)] p-1"><PlusCircle size={14} /></button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">50%</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">90%</button>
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
              <th className="table-head py-2 text-left">Name</th>
              <th className="table-head py-2 text-left">Primary contact</th>
              <th className="table-head py-2 text-left">Phone</th>
              <th className="table-head py-2 text-left">Owner</th>
              <th className="table-head py-2 text-left">Labels</th>
              <th className="table-head py-2 text-left">Created at</th>
              <th className="table-head py-2 text-left">Status</th>
              <th className="table-head py-2" />
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.name} className="border-t border-[var(--border)]">
                <td className="table-cell py-2">{lead.name}</td>
                <td className="table-cell py-2">
                  <div className="flex items-center gap-2">
                    <Image src="https://i.pravatar.cc/44" alt="contact" width={22} height={22} className="rounded-full" />
                    {lead.contact}
                  </div>
                </td>
                <td className="table-cell py-2 whitespace-pre-line">{lead.phone}</td>
                <td className="table-cell py-2">
                  <div className="flex items-center gap-2">
                    <Image src="https://i.pravatar.cc/45" alt="owner" width={22} height={22} className="rounded-full" />
                    {lead.owner}
                  </div>
                </td>
                <td className="table-cell py-2">{lead.label ? <span className={`rounded px-2 py-0.5 text-[11px] ${lead.label.className}`}>{lead.label.label}</span> : ""}</td>
                <td className="table-cell py-2">{lead.createdAt}</td>
                <td className="table-cell py-2"><span className={`rounded px-2 py-0.5 text-[11px] ${lead.status.className}`}>{lead.status.label}</span></td>
                <td className="py-2 text-right text-[#9ba9b8]">o o x</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-[#718194]">
        <div className="flex items-center gap-2">
          <select className="rounded border border-[var(--border)] px-2 py-1"><option>10</option></select>
          <span>1-10 / 100</span>
        </div>
        <div className="flex items-center gap-3">
          <button>{"<"}</button>
          <button className="rounded border border-[var(--border)] px-2">1</button>
          <button>2</button><button>3</button><button>4</button><button>5</button><button>...</button><button>10</button><button>{">"}</button>
        </div>
      </div>
    </div>
  );
}

