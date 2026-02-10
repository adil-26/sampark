import { LucideIcon } from "lucide-react";

interface StatCardProps {
    icon: LucideIcon;
    value: string | number;
    label: string;
    color: string;
    bgGradient: string;
}

export default function StatCard({
    icon: Icon,
    value,
    label,
    color,
}: StatCardProps) {
    return (
        <div className="card flex items-center gap-5 py-4 px-6 h-full">
            <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${color}15` }}
            >
                <Icon size={18} style={{ color: color }} />
            </div>
            <div className="flex-1 flex flex-col items-center">
                <p className="text-2xl font-bold text-gray-700 leading-tight">{value}</p>
                <p className="text-[11px] text-gray-500 font-medium">{label}</p>
            </div>
        </div>
    );
}
