"use client";

import { Clock, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

export default function ClockWidget() {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const updateTime = () => {
            setTime(
                new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                }).toLowerCase()
            );
        };
        updateTime();
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="card flex items-center justify-between gap-4 py-4 px-6 border-l-[4px] border-l-[#4e73df]">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#4e73df15] flex items-center justify-center">
                    <Clock size={20} className="text-[#4e73df]" />
                </div>
                <div>
                    <div className="flex items-center gap-2 mb-0.5">
                        <button className="text-[10px] text-gray-400 border border-gray-200 px-2 py-0.5 rounded flex items-center gap-1 hover:bg-gray-50">
                            <LogOut size={10} className="rotate-180" /> Clock Out
                        </button>
                    </div>
                    <p className="text-[11px] text-gray-500">
                        Clock started at : {time ?? "12:14:56 pm"}
                    </p>
                </div>
            </div>
        </div>
    );
}
