"use client";

import { Save, Search } from "lucide-react";
import { useState } from "react";

const initialTodos = [
    { text: "Setup IP restriction for time logs", done: false },
    { text: "Re-arrange the widgets of my dashboard", done: false },
    { text: "Set roles and permissions for team members", done: false },
];

export default function TodoWidget() {
    const [todos] = useState(initialTodos);
    const [activeTab, setActiveTab] = useState<"todo" | "done">("todo");

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[var(--text-dark)] flex items-center gap-2">
                    <span className="text-base">✅</span> To do (Private)
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                </h3>
                <span className="text-xs text-[var(--text-muted)]">Sortable</span>
            </div>

            {/* Input */}
            <div className="flex gap-2 mb-3">
                <input
                    type="text"
                    placeholder="Add a to do..."
                    className="flex-1 text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[var(--primary)] transition-colors"
                />
                <button className="px-4 py-2 bg-[var(--success)] text-white text-xs font-medium rounded-lg hover:bg-green-600 transition-colors flex items-center gap-1">
                    <Save size={14} /> Save
                </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-4 mb-3 border-b border-gray-100 pb-2">
                <button
                    onClick={() => setActiveTab("todo")}
                    className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === "todo"
                            ? "border-[var(--primary)] text-[var(--primary)]"
                            : "border-transparent text-[var(--text-muted)]"
                        }`}
                >
                    To do
                </button>
                <button
                    onClick={() => setActiveTab("done")}
                    className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === "done"
                            ? "border-[var(--primary)] text-[var(--primary)]"
                            : "border-transparent text-[var(--text-muted)]"
                        }`}
                >
                    Done
                </button>
                <div className="ml-auto flex items-center gap-1 text-[var(--text-muted)]">
                    <span className="text-xs">Search</span>
                    <Search size={14} />
                </div>
            </div>

            {/* Todo items */}
            <div className="space-y-2">
                {todos.map((todo, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                        <input
                            type="checkbox"
                            checked={todo.done}
                            readOnly
                            className="w-4 h-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]"
                        />
                        <span className="text-sm text-[var(--text-dark)] flex-1">{todo.text}</span>
                        <span className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            •••
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
