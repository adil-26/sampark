"use client";

import { MoreHorizontal } from "lucide-react";

const invoiceData = [
    { status: "Overdue", count: 7, amount: "$2,948.50", color: "#e74a3b" },
    { status: "Not paid", count: 8, amount: "$3,556.00", color: "#f6c23e" },
    { status: "Partially paid", count: 9, amount: "$10,720.00", color: "#36b9cc" },
    { status: "Fully paid", count: 13, amount: "$13,490.00", color: "#4e73df" },
    { status: "Draft", count: 3, amount: "$320.00", color: "#858796" },
];

export default function InvoiceOverview() {
    return (
        <div className="card h-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <span className="text-gray-400">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    </span>
                    <h3 className="text-sm font-bold text-gray-700">Invoice Overview</h3>
                </div>
                <MoreHorizontal size={14} className="text-gray-400 cursor-pointer" />
            </div>

            <div className="space-y-4">
                {invoiceData.map((item) => (
                    <div key={item.status} className="flex items-center justify-between text-[13px]">
                        <div className="flex items-center gap-3">
                            <span className="text-[#e74a3b] font-bold w-4">{item.count}</span>
                            <span className="text-gray-600">{item.status}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex gap-0.5">
                                {[1, 2, 3, 4].map((i) => (
                                    <span key={i} className="w-1 h-3 rounded-full" style={{ backgroundColor: i === 1 ? item.color : '#eaecf4' }} />
                                ))}
                            </div>
                            <span className="text-gray-700 font-medium w-20 text-right">{item.amount}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#eaecf4]">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-[11px] text-gray-500">Total invoiced</p>
                        <p className="text-lg font-bold text-gray-700">$27,766.00</p>
                        <div className="mt-4">
                            <p className="text-[11px] text-gray-500">Due</p>
                            <p className="text-lg font-bold text-gray-700">$6,396.00</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end">
                        <p className="text-[10px] text-gray-400 mb-2">Last 12 months</p>
                        <div className="w-32 h-16 relative">
                            {/* Area line chart lookalike */}
                            <svg width="100%" height="100%" viewBox="0 0 100 50">
                                <path d="M0 45 Q 25 45, 50 35 T 100 10 L 100 50 L 0 50 Z" fill="url(#grad)" />
                                <path d="M0 45 Q 25 45, 50 35 T 100 10" fill="none" stroke="#4e73df" strokeWidth="1" />
                                <defs>
                                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#4e73df', stopOpacity: 0.1 }} />
                                        <stop offset="100%" style={{ stopColor: '#4e73df', stopOpacity: 0 }} />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
