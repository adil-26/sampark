"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Filter, PlusCircle, Tag, Upload, Trash2 } from "lucide-react";
import type { Lead, LeadStatus } from "@/lib/types";

const STATUS_OPTIONS: LeadStatus[] = ["New", "Negotiation", "Discussion", "Qualified", "Won", "Lost"];

const statusClass: Record<LeadStatus, string> = {
  New: "bg-[#f1b61f] text-white",
  Negotiation: "bg-[#c696ef] text-white",
  Discussion: "bg-[#28c3bf] text-white",
  Qualified: "bg-[#3ca0db] text-white",
  Won: "bg-[#79c64b] text-white",
  Lost: "bg-[#ef4d6d] text-white",
};

type LeadForm = {
  name: string;
  contact: string;
  phone: string;
  owner: string;
  label: string;
  status: LeadStatus;
};

const initialForm: LeadForm = {
  name: "",
  contact: "",
  phone: "",
  owner: "",
  label: "",
  status: "New",
};

export default function LeadsTable() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<LeadForm>(initialForm);
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      void (async () => {
        const res = await fetch("/api/leads", { cache: "no-store" });
        const data = (await res.json()) as Lead[];
        setLeads(data);
      })();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  async function addLead() {
    if (!form.name || !form.contact || !form.owner) return;
    setSaving(true);
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) return;
    const created = (await res.json()) as Lead;
    setLeads((prev) => [created, ...prev]);
    setForm(initialForm);
    setShowAdd(false);
  }

  async function updateLeadStatus(id: string, status: LeadStatus) {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) return;
    const updated = (await res.json()) as Lead;
    setLeads((prev) => prev.map((item) => (item.id === id ? updated : item)));
  }

  async function deleteLead(id: string) {
    const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (!res.ok) return;
    setLeads((prev) => prev.filter((item) => item.id !== id));
  }

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((lead) =>
      `${lead.name} ${lead.contact} ${lead.owner} ${lead.status} ${lead.phone} ${lead.label}`.toLowerCase().includes(q),
    );
  }, [leads, search]);

  return (
    <div className="card p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <button className="border-b-2 border-[#334457] pb-1 font-semibold text-[#334457]">Leads</button>
          <button className="text-[#6b7c8f]">Kanban</button>
        </div>
        <div className="flex gap-2 text-sm">
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]">
            <Tag size={14} />Manage labels
          </button>
          <button className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]">
            <Upload size={14} />Import leads
          </button>
          <button
            type="button"
            onClick={() => setShowAdd((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-3 py-1.5 text-[#607183]"
          >
            <PlusCircle size={14} />Add lead
          </button>
        </div>
      </div>

      {showAdd ? (
        <div className="mb-3 grid grid-cols-1 gap-2 rounded border border-[var(--border)] p-3 text-sm md:grid-cols-6">
          <input
            className="rounded border border-[var(--border)] px-2 py-1.5"
            placeholder="Company"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <input
            className="rounded border border-[var(--border)] px-2 py-1.5"
            placeholder="Contact"
            value={form.contact}
            onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
          />
          <input
            className="rounded border border-[var(--border)] px-2 py-1.5"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          />
          <input
            className="rounded border border-[var(--border)] px-2 py-1.5"
            placeholder="Owner"
            value={form.owner}
            onChange={(e) => setForm((prev) => ({ ...prev, owner: e.target.value }))}
          />
          <select
            className="rounded border border-[var(--border)] px-2 py-1.5"
            value={form.status}
            onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as LeadStatus }))}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void addLead()}
              disabled={saving}
              className="rounded bg-[#334457] px-3 py-1.5 text-white disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded border border-[var(--border)] px-3 py-1.5"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      <div className="mb-3 flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm text-[#607183]">
        <div className="flex items-center gap-2">
          <button className="rounded border border-[var(--border)] px-3 py-1">
            <Filter size={14} className="inline" /> Filters
          </button>
          <button className="rounded border border-[var(--border)] p-1">
            <PlusCircle size={14} />
          </button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">50%</button>
          <button className="rounded-full border border-[var(--border)] px-3 py-1">90%</button>
        </div>
        <div className="flex items-center gap-3">
          <button>Excel</button>
          <button>Print</button>
          <div className="relative">
            <Search size={14} className="absolute left-2 top-2 text-[#93a2b4]" />
            <input
              className="rounded border border-[var(--border)] py-1.5 pl-7 pr-3"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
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
              <th className="table-head py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="border-t border-[var(--border)]">
                <td className="table-cell py-2">{lead.name}</td>
                <td className="table-cell py-2">{lead.contact}</td>
                <td className="table-cell py-2 whitespace-pre-line">{lead.phone}</td>
                <td className="table-cell py-2">{lead.owner}</td>
                <td className="table-cell py-2">
                  {lead.label ? <span className="rounded bg-[#b62dc1] px-2 py-0.5 text-[11px] text-white">{lead.label}</span> : ""}
                </td>
                <td className="table-cell py-2">{new Date(lead.createdAt).toLocaleString()}</td>
                <td className="table-cell py-2">
                  <select
                    value={lead.status}
                    onChange={(e) => void updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                    className={`rounded px-2 py-0.5 text-[11px] ${statusClass[lead.status]}`}
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status} className="text-black">
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    onClick={() => void deleteLead(lead.id)}
                    className="rounded border border-[var(--border)] p-1 text-[#9ba9b8] hover:text-[#ef4d6d]"
                    aria-label={`Delete ${lead.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm text-[#718194]">
        <div>{filteredLeads.length} lead(s)</div>
      </div>
    </div>
  );
}
