"use client";

import {
    Search,
    PlusCircle,
    Grid3X3,
    Globe,
    Clock,
    Bell,
    Mail,
    Menu,
    MessageCircle,
    BarChart3,
    Monitor,
    CheckCircle,
    Briefcase
} from "lucide-react";

export default function Topbar() {
    return (
        <header
            style={{ height: "var(--topbar-height)" }}
            className="fixed top-0 left-0 right-0 bg-white border-b border-[#e3e6f0] flex items-center justify-between px-6 z-50 shadow-sm"
        >
            {/* Left side */}
            <div className="flex items-center gap-0">
                <div className="flex items-center gap-2 mr-8">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4e73df] to-[#224abe] flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                    </div>
                    <span className="font-extrabold text-[#36b9cc] text-xl tracking-wide uppercase">RISE</span>
                </div>

                <div className="flex items-center gap-1 border-l border-gray-100 pl-4">
                    <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-colors">
                        <Menu size={18} />
                    </button>
                    <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-colors">
                        <CheckCircle size={18} />
                    </button>
                    <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-colors">
                        <Grid3X3 size={18} />
                    </button>
                    <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-colors">
                        <Briefcase size={18} />
                    </button>
                    <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-colors">
                        <Monitor size={18} />
                    </button>
                </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-1">
                <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-all">
                    <Search size={18} />
                </button>
                <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-all">
                    <PlusCircle size={18} />
                </button>
                <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-all">
                    <Globe size={18} />
                </button>
                <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-all">
                    <Clock size={18} />
                </button>
                <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-all relative">
                    <Bell size={18} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <button className="p-2.5 text-gray-400 hover:text-[#4e73df] transition-all">
                    <Mail size={18} />
                </button>

                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-100 group cursor-pointer">
                    <div className="w-8 h-8 rounded-full border border-gray-200 p-0.5 overflow-hidden">
                        <img
                            src="https://t4.ftcdn.net/jpg/02/14/74/61/360_F_214746128_31JkeaP6nnUuBBhhchP7M97G6w15e21Q.jpg"
                            alt="user"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>
                    <span className="text-sm font-medium text-gray-500 group-hover:text-gray-800 transition-colors">John Doe</span>
                </div>
            </div>
        </header>
    );
}
