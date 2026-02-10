"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
    { name: "To do", value: 83, color: "#f6c23e" },
    { name: "In progress", value: 62, color: "#4e73df" },
    { name: "Review", value: 70, color: "#6b46c1" },
    { name: "Done", value: 173, color: "#1cc88a" },
    { name: "Expired", value: 137, color: "#e74a3b" },
];

export default function TaskOverview() {
    return (
        <div className="card h-full">
            <div className="flex items-center gap-2 mb-8">
                <span className="text-gray-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                </span>
                <h3 className="text-sm font-bold text-gray-700">All Tasks Overview</h3>
            </div>

            <div className="flex flex-col items-center">
                <div className="w-full h-48 relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                innerRadius={60}
                                outerRadius={85}
                                paddingAngle={0}
                                dataKey="value"
                                strokeWidth={0}
                                startAngle={90}
                                endAngle={450}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="w-full mt-6 grid grid-cols-2 gap-x-8 gap-y-2 px-4">
                    {data.map((item) => (
                        <div key={item.name} className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-gray-500">{item.name}</span>
                            </div>
                            <span className="text-gray-800 font-bold">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#eaecf4] flex gap-6 text-[11px]">
                <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 border border-red-400 text-red-400 rounded-full flex items-center justify-center text-[8px] font-bold">!</span>
                    <span className="text-red-400 font-bold">18</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 border border-red-300 text-red-300 rounded-full flex items-center justify-center text-[8px] font-bold">!</span>
                    <span className="text-red-300 font-bold">29</span>
                </div>
                <div className="flex items-center gap-1.5 text-green-500 font-bold">
                    <span className="text-[10px]">↑</span>
                    <span>40</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-300 font-bold">
                    <span className="text-[10px]">↓</span>
                    <span>29</span>
                </div>
            </div>
        </div>
    );
}
