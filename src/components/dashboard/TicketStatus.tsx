"use client";

const ticketCategories = [
    { label: "General Supp...", count: 14 },
    { label: "Sales Inquiry", count: 19 },
    { label: "Bug Reports", count: 22 },
];

const ticketStats = [
    { label: "New", count: 20, color: "#f6c23e" },
    { label: "Open", count: 35, color: "#e74a3b" },
    { label: "Closed", count: 69, color: "#4e73df" },
];

export default function TicketStatus() {
    return (
        <div className="card">
            <h3 className="text-sm font-semibold text-[var(--text-dark)] mb-4 flex items-center gap-2">
                <span className="text-base">🎫</span> Ticket Status
            </h3>

            <div className="flex gap-6">
                {/* Left - Status */}
                <div className="space-y-2">
                    {ticketStats.map((item) => (
                        <div key={item.label} className="flex items-center gap-2">
                            <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-[var(--text-muted)] w-14">{item.label}</span>
                            <span className="text-sm font-semibold text-[var(--text-dark)]">
                                {item.count}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Right - Categories */}
                <div className="space-y-2">
                    {ticketCategories.map((item) => (
                        <div key={item.label} className="flex items-center gap-2">
                            <span className="text-sm text-[var(--text-muted)]">{item.label}</span>
                            <span className="text-sm font-semibold text-[var(--primary)]">
                                {item.count}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Ticket chart */}
            <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-[var(--text-muted)] mb-2">New tickets in last 30 days</p>
                <div className="flex gap-0.5 h-16 items-end">
                    {[5, 8, 3, 6, 9, 4, 7, 2, 8, 6, 5, 3, 7, 9, 4, 6, 8, 3, 5, 7, 4, 8, 6, 3, 9, 5, 7, 4, 6, 8].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-[var(--primary)] rounded-t opacity-60 hover:opacity-100 transition-opacity"
                            style={{ height: `${h * 6}px` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
