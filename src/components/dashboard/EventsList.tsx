export default function EventsList() {
    const events = [
        {
            title: "Company Anniversary Celebration",
            time: "Today, 01:10:00 am – 02:30:00 am",
            icon: "🎉",
            color: "#f6c23e",
        },
        {
            title: "nirva",
            time: "Wed, February 11, 01:00:00 am – Fri, February 27, 01:00:00 am",
            icon: "📌",
            color: "#1cc88a",
        },
        {
            title: "Industry Panel Discussion",
            time: "Sat, February 14, 07:59:00 pm – 09:39:00 pm",
            icon: "🔒",
            color: "#4e73df",
        },
        {
            title: "Leadership Summit",
            time: "Mon, February 23, 05:37:00 am – 06:47:00 am",
            icon: "🔒",
            color: "#e74a3b",
        },
    ];

    return (
        <div className="card">
            <h3 className="text-sm font-semibold text-[var(--text-dark)] mb-4 flex items-center gap-2">
                <span className="text-base">📅</span> Events
            </h3>

            <div className="space-y-3">
                {events.map((event, i) => (
                    <div key={i} className="flex items-start gap-3">
                        <span
                            className="text-lg mt-0.5"
                            style={{ filter: `hue-rotate(${i * 60}deg)` }}
                        >
                            {event.icon}
                        </span>
                        <div>
                            <p className="text-sm font-medium text-[var(--primary)] hover:underline cursor-pointer">
                                {event.title}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">{event.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
