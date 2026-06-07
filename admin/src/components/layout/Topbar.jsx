import { Menu, Search } from "lucide-react";
import { useAuth } from "../../features/auth/useAuth";
import NotificationBell from "../../features/notifications/NotificationBell";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase() || "NQ";
}

export default function Topbar({ onOpenMenu }) {
  const { user } = useAuth();
  const initials = getInitials(user?.name);

  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-xl sm:px-7">
      <div className="flex items-center gap-3">
        <button aria-label="Mở menu" className="rounded-xl border border-slate-200 p-2.5 text-slate-600 lg:hidden" onClick={onOpenMenu}><Menu size={19} /></button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input className="w-72 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-cyan-500 focus:bg-white" placeholder="Tìm nhanh lead, tài liệu..." />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <NotificationBell />
        <div className="flex items-center gap-3 border-l border-slate-200 pl-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-xs font-black text-acid">{initials}</span>
          <span className="hidden sm:block">
            <strong className="block text-xs font-extrabold text-slate-900">{user?.name}</strong>
            <small className="text-[11px] text-slate-400">{user?.role}</small>
          </span>
        </div>
      </div>
    </header>
  );
}
