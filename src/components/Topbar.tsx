"use client";

import Image from "next/image";
import {
  Search,
  PlusCircle,
  Globe,
  Clock3,
  Bell,
  Mail,
  Menu,
  CircleCheck,
  Grid3X3,
  Briefcase,
  Monitor,
} from "lucide-react";

export default function Topbar() {
  return (
    <header
      style={{ height: "var(--topbar-height)", left: "var(--sidebar-width)" }}
      className="fixed top-0 right-0 z-50 flex items-center justify-between border-b border-[var(--border)] bg-white px-4"
    >
      <div className="flex items-center gap-1 text-[#7d8a99]">
        <button className="p-2" aria-label="Menu">
          <Menu size={17} />
        </button>
        <button className="p-2" aria-label="Checklist">
          <CircleCheck size={17} />
        </button>
        <button className="p-2" aria-label="Apps">
          <Grid3X3 size={17} />
        </button>
        <button className="p-2" aria-label="Work">
          <Briefcase size={17} />
        </button>
        <button className="p-2" aria-label="Screen">
          <Monitor size={17} />
        </button>
      </div>

      <div className="flex items-center gap-1 text-[#748394]">
        <button className="p-2" aria-label="Search">
          <Search size={17} />
        </button>
        <button className="p-2" aria-label="Create">
          <PlusCircle size={17} />
        </button>
        <button className="p-2" aria-label="Language">
          <Globe size={17} />
        </button>
        <button className="p-2" aria-label="Time">
          <Clock3 size={17} />
        </button>
        <button className="relative p-2" aria-label="Notifications">
          <Bell size={17} />
          <span className="absolute right-1 top-1 h-4 min-w-4 rounded-full bg-[#ef476f] px-1 text-center text-[10px] font-semibold leading-4 text-white">
            1
          </span>
        </button>
        <button className="p-2" aria-label="Messages">
          <Mail size={17} />
        </button>

        <div className="ml-2 flex items-center gap-2 pl-2">
          <Image
            src="https://i.pravatar.cc/80?img=12"
            alt="smapark"
            width={26}
            height={26}
            className="rounded-full border border-[#dce4ee]"
          />
          <span className="text-sm text-[#6b7b8d]">smapark</span>
        </div>
      </div>
    </header>
  );
}

