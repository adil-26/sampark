"use client";

import { Search, Filter, PlusCircle, Tag, CirclePlus } from "lucide-react";

type Invoice = {
  id: string;
  client: string;
  project: string;
  billDate: string;
  dueDate: string;
  total: string;
  received: string;
  due: string;
  status: { label: string; className: string };
};

const invoices: Invoice[] = [
  { id: "INV #28", client: "Demo Client", project: "Product Photography and Cataloging", billDate: "17-02-2026", dueDate: "-", total: "-$500.00", received: "$0.00", due: "$0.00", status: { label: "-", className: "" } },
  { id: "INV #27", client: "Fritsch, Okuneva and Armstrong", project: "Social Media Marketing Campaign", billDate: "12-02-2026", dueDate: "26-02-2026", total: "$120.00", received: "$0.00", due: "$120.00", status: { label: "Draft", className: "bg-[#707787] text-white" } },
  { id: "INV #23", client: "Adrain Ondricka", project: "Podcast Production and Editing", billDate: "11-02-2026", dueDate: "25-02-2026", total: "$90.00", received: "$90.00", due: "$0.00", status: { label: "Fully paid", className: "bg-[#5a677f] text-white" } },
  { id: "INV #22", client: "Abshire-Swaniawski", project: "SEO Optimization Strategy", billDate: "08-02-2026", dueDate: "22-02-2026", total: "$360.00", received: "$360.00", due: "$0.00", status: { label: "Fully paid", className: "bg-[#5a677f] text-white" } },
  { id: "INV #21", client: "Demo Client", project: "Product Photography and Cataloging", billDate: "10-02-2026", dueDate: "22-02-2026", total: "$500.00", received: "$0.00", due: "$0.00", status: { label: "Credited", className: "bg-[#ef4d6d] text-white" } },
  { id: "INV #19", client: "Janice Quigley", project: "E-commerce Website Design", billDate: "09-02-2026", dueDate: "21-02-2026", total: "$90.00", received: "$0.00", due: "$90.00", status: { label: "Not paid", className: "bg-[#f3b61f] text-white" } },
  { id: "INV #15", client: "Adrain Ondricka", project: "Social Media Content Calendar", billDate: "08-02-2026", dueDate: "22-02-2026", total: "$90.00", received: "$90.00", due: "$0.00", status: { label: "Fully paid", className: "bg-[#5a677f] text-white" } },
  { id: "INV #13", client: "Fritsch, Okuneva and Armstrong", project: "Social Media Marketing Campaign", billDate: "13-02-2026", dueDate: "27-02-2026", total: "$1,000.00", received: "$0.00", due: "$1,000.00", status: { label: "Not paid", className: "bg-[#f3b61f] text-white" } },
  { id: "INV #10", client: "Demo Client", project: "Product Photography and Cataloging", billDate: "11-02-2026", dueDate: "09-02-2026", total: "$66.00", received: "$0.00", due: "$66.00", status: { label: "Overdue", className: "bg-[#ef4d6d] text-white" } },
  { id: "INV #9", client: "Demo Client", project: "Product Photography and Cataloging", billDate: "03-02-2026", dueDate: "17-02-2026", total: "$100.00", received: "$0.00", due: "$100.00", status: { label: "Not paid", className: "bg-[#f3b61f] text-white" } },
];

export default function InvoicesTable() {
  return (
    <div className="card p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <button className="border-b-2 border-[#334457] pb-1 font-semibold text-[#334457]">Invoices</button>
          <button className="text-[#6b7c8f]">Recurring Invoices</button>
        </div>
        <div className="flex gap-2 text-sm">
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><Tag size={14} />Manage labels</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><CirclePlus size={14} />Add payment</button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"><PlusCircle size={14} />Add invoice</button>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm text-[#607183]">
        <div className="flex items-center gap-2">
          <button className="rounded border border-[var(--border)] px-3 py-1"><Filter size={14} className="inline" /> Filters</button>
          <button className="rounded border border-[var(--border)] p-1"><PlusCircle size={14} /></button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">Credit Notes</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">Invoices</button>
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
              <th className="table-head py-2 text-left">Invoice ID</th>
              <th className="table-head py-2 text-left">Client</th>
              <th className="table-head py-2 text-left">Project</th>
              <th className="table-head py-2 text-left">Bill date</th>
              <th className="table-head py-2 text-left">Due date</th>
              <th className="table-head py-2 text-left">Total invoiced</th>
              <th className="table-head py-2 text-left">Payment Received</th>
              <th className="table-head py-2 text-left">Due</th>
              <th className="table-head py-2 text-left">Status</th>
              <th className="table-head py-2" />
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-t border-[var(--border)]">
                <td className="table-cell py-2">{inv.id}</td>
                <td className="table-cell py-2">{inv.client}</td>
                <td className="table-cell py-2">{inv.project}</td>
                <td className="table-cell py-2">{inv.billDate}</td>
                <td className="table-cell py-2">{inv.dueDate}</td>
                <td className="table-cell py-2">{inv.total}</td>
                <td className="table-cell py-2">{inv.received}</td>
                <td className="table-cell py-2">{inv.due}</td>
                <td className="table-cell py-2">{inv.status.label === "-" ? "-" : <span className={`rounded px-2 py-0.5 text-[11px] ${inv.status.className}`}>{inv.status.label}</span>}</td>
                <td className="py-2 text-right text-[#9ba9b8]">o ...</td>
              </tr>
            ))}
            <tr className="border-t border-[var(--border)]">
              <td colSpan={5} className="py-2" />
              <td className="table-cell py-2 font-semibold">$1,916.00</td>
              <td className="table-cell py-2 font-semibold">$540.00</td>
              <td className="table-cell py-2 font-semibold">$1,376.00</td>
              <td colSpan={2} className="table-cell py-2">Total</td>
            </tr>
            <tr className="border-t border-[var(--border)]">
              <td colSpan={5} className="py-2" />
              <td className="table-cell py-2 font-semibold">$10,156.00</td>
              <td className="table-cell py-2 font-semibold">$4,660.00</td>
              <td className="table-cell py-2 font-semibold">$5,496.00</td>
              <td colSpan={2} className="table-cell py-2">Total of all pages</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-[#718194]">
        <div className="flex items-center gap-2">
          <select className="rounded border border-[var(--border)] px-2 py-1"><option>10</option></select>
          <span>1-10 / 12</span>
        </div>
        <div className="flex items-center gap-3">
          <button>{"<"}</button><button className="rounded border border-[var(--border)] px-2">1</button><button>2</button><button>{">"}</button>
        </div>
      </div>
    </div>
  );
}
