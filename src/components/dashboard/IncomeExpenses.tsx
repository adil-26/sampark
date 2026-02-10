"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const thisYearData = [
    { name: "Income", value: 21370, color: "#1cc88a" },
    { name: "Expense", value: 6120, color: "#e74a3b" },
];

export default function IncomeExpenses() {
    return (
        <div className="card h-full">
            <div className="flex items-center gap-2 mb-6">
                <span className="text-gray-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                </span>
                <h3 className="text-sm font-bold text-gray-700">Income vs Expenses</h3>
            </div>

            <div className="flex items-center gap-4 py-2">
                <div className="w-32 h-32 relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={thisYearData}
                                innerRadius={35}
                                outerRadius={50}
                                paddingAngle={0}
                                dataKey="value"
                                strokeWidth={0}
                            >
                                {thisYearData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex-1 space-y-4">
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">This Year</p>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#1cc88a]" />
                            <span className="text-[13px] font-bold text-gray-700">$21,370.00</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#e74a3b]" />
                            <span className="text-[13px] font-bold text-gray-700">$6,120.00</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#eaecf4]">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-2">Last Year</p>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#1cc88a]" />
                        <span className="text-[11px] text-gray-500">$0.00</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#e74a3b]" />
                        <span className="text-[11px] text-gray-500">$3,100.00</span>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <p className="text-[10px] text-gray-400 font-bold mb-2">This Year</p>
                <div className="w-full h-16 relative">
                    {/* Visual placeholder for the area chart beneath */}
                    <svg width="100%" height="100%" viewBox="0 0 100 30">
                        <path d="M0 25 L 10 22 L 20 28 L 30 20 L 40 24 L 50 15 L 60 22 L 70 12 L 80 18 L 90 8 L 100 15 L 100 30 L 0 30 Z" fill="#1cc88a10" />
                        <path d="M0 25 L 10 22 L 20 28 L 30 20 L 40 24 L 50 15 L 60 22 L 70 12 L 80 18 L 90 8 L 100 15" fill="none" stroke="#1cc88a30" strokeWidth="0.5" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
