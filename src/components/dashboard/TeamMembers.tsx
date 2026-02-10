export default function TeamMembers() {
    return (
        <div className="card">
            <h3 className="text-sm font-semibold text-[var(--text-dark)] mb-4 flex items-center gap-2">
                <span className="text-base">👥</span> Team Members Overview
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                    <p className="text-3xl font-bold text-[var(--primary)]">5</p>
                    <p className="text-xs text-[var(--text-muted)]">Team members</p>
                </div>
                <div className="text-center">
                    <p className="text-3xl font-bold text-[var(--success)]">0</p>
                    <p className="text-xs text-[var(--text-muted)]">On leave today</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="text-center bg-red-50 rounded-xl p-3">
                    <p className="text-2xl font-bold text-red-500">3</p>
                    <div className="w-full bg-red-200 h-1 rounded-full mt-2 mb-1">
                        <div className="h-full bg-red-500 rounded-full" style={{ width: "60%" }} />
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">Members Clocked In</p>
                </div>
                <div className="text-center bg-orange-50 rounded-xl p-3">
                    <p className="text-2xl font-bold text-orange-500">2</p>
                    <div className="w-full bg-orange-200 h-1 rounded-full mt-2 mb-1">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: "40%" }} />
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">Members Clocked Out</p>
                </div>
            </div>
        </div>
    );
}
