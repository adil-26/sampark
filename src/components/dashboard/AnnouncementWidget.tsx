export default function AnnouncementWidget() {
    return (
        <div className="card">
            <h3 className="text-sm font-semibold text-[var(--text-dark)] mb-3 flex items-center gap-2">
                <span className="text-base">📢</span> Last announcement
            </h3>
            <p className="text-sm text-[var(--text-muted)]">Tomorrow is holiday!</p>
        </div>
    );
}
