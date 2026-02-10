"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
    { name: "Open", value: 25, color: "#1cc88a" },
    { name: "Completed", value: 7, color: "#4e73df" },
    { name: "Hold", value: 0, color: "#f6c23e" },
];

export default function ProjectsOverview() {
    const total = data.reduce((a, b) => a + b.value, 0);
    const progression = 32;

    return (
        <div className="card h-full">
            <div className="flex items-center gap-2 mb-6">
                <span className="text-gray-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                </span>
                <h3 className="text-sm font-bold text-gray-700">Projects Overview</h3>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                <div>
                    <p className="text-2xl font-bold text-[#1cc88a]">25</p>
                    <p className="text-[11px] text-gray-500 uppercase tracking-tight">Open</p>
                </div>
                <div>
                    <p className="text-2xl font-bold text-[#e74a3b]">7</p>
                    <p className="text-[11px] text-gray-500 uppercase tracking-tight">Completed</p>
                </div>
                <div>
                    <p className="text-2xl font-bold text-[#f6c23e]">0</p>
                    <p className="text-[11px] text-gray-500 uppercase tracking-tight">Hold</p>
                </div>
            </div>

            <div className="relative mt-10">
                <div className="w-full h-8 bg-[#f8f9fc] rounded-full border border-[#e3e6f0] overflow-hidden flex items-center">
                    <div
                        className="h-full bg-[#1cc88a50] border-r border-[#1cc88a] flex items-center justify-end pr-4"
                        style={{ width: `${progression}%` }}
                    >
                        <span className="text-[11px] font-bold text-gray-600">Progression {progression}%</span>
                    </div>
                </div>
            </div>

            <div className="mt-12 flex items-center justify-between">
                <div>
                    <p className="text-3xl font-bold text-[#e74a3b]">0</p>
                    <p className="text-[11px] text-gray-500">Reminder Today</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                        <span className="text-red-400 text-sm">🔔</span>
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-gray-700">Next reminder</p>
                        <p className="text-[11px] text-gray-500">- aa</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
