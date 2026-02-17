import { Ticket } from "lucide-react";

const left = [
  { label: "New", value: 21, color: "#e8ac24" },
  { label: "Open", value: 39, color: "#ef4d6d" },
  { label: "Closed", value: 69, color: "#4f74e6" },
];

const right = [
  { label: "General Support", value: 16 },
  { label: "Bug Reports", value: 25 },
  { label: "Sales Inquiry", value: 19 },
];

export default function TicketStatus() {
  return (
    <div className="card p-4">
      <h3 className="section-title mb-4">
        <Ticket size={15} className="text-[#93a1af]" /> Ticket Status
      </h3>

      <div className="grid grid-cols-2 gap-2 border-b border-[var(--border)] pb-4">
        <div className="space-y-2 pr-3">
          {left.map((row) => (
            <div key={row.label} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-[#617284]">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: row.color }} />
                {row.label}
              </span>
              <span className="font-semibold text-[#334457]">{row.value}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2 border-l border-[var(--border)] pl-3">
          {right.map((row) => (
            <div key={row.label} className="flex items-center justify-between text-sm text-[#617284]">
              <span>{row.label}</span>
              <span className="font-semibold text-[#ef4d6d]">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm text-[#7f8d9c]">New tickets in last 30 days</p>
      <div className="mt-2 flex h-16 items-end gap-2">
        {[20, 45, 30, 25, 40, 37, 29, 43, 34, 47, 22, 40, 33, 31, 45, 26].map((h, idx) => (
          <span key={idx} className="w-2 rounded-t bg-[#18b588]" style={{ height: `${h}px` }} />
        ))}
      </div>
    </div>
  );
}
