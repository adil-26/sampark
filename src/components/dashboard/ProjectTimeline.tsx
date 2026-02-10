export default function ProjectTimeline() {
    const timelineItems = [
        {
            user: "John Doe",
            time: "Today at 05:30:08 pm",
            action: "Updated",
            task: "Task: #3508 - Manage website comments and spam",
            status: "Status: Done → To do",
            project: "Project: Website Maintenance and Updates",
            color: "#e74a3b",
        },
        {
            user: "John Doe",
            time: "Today at 05:30:06 pm",
            action: "Updated",
            task: "Task: #3508 - Manage website comments and spam",
            status: "Status: In progress → Done",
            project: "Project: Website Maintenance and Updates",
            color: "#f6c23e",
        },
    ];

    return (
        <div className="card">
            <h3 className="text-sm font-semibold text-[var(--text-dark)] mb-4 flex items-center gap-2">
                <span className="text-base">🕐</span> Project Timeline
            </h3>

            <div className="space-y-4">
                {timelineItems.map((item, i) => (
                    <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                                <span className="text-white font-semibold text-xs">JD</span>
                            </div>
                            {i < timelineItems.length - 1 && (
                                <div className="w-0.5 flex-1 bg-gray-200 mt-1" />
                            )}
                        </div>
                        <div className="flex-1 pb-4">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-semibold text-[var(--text-dark)]">
                                    {item.user}
                                </span>
                                <span className="text-xs text-[var(--text-muted)]">{item.time}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                                <span
                                    className="text-xs px-2 py-0.5 rounded font-medium text-white"
                                    style={{ backgroundColor: item.color }}
                                >
                                    {item.action}
                                </span>
                                <span className="text-xs text-[var(--text-muted)]">{item.task}</span>
                            </div>
                            <p className="text-xs text-[var(--text-muted)]">• {item.status}</p>
                            <p className="text-xs text-[var(--text-muted)] mt-1">{item.project}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
