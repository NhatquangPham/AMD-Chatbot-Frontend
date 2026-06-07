import { BookOpenText, BotMessageSquare, LayoutDashboard, LogOut, MessageSquareMore, Settings2, UsersRound, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { enabledMockModules } from "../../config/appConfig";
import { useAuth } from "../../features/auth/useAuth";
import { ROUTES } from "../../routes/routePaths";

const navItems = [
  { label: "Tổng quan", to: ROUTES.DASHBOARD, icon: LayoutDashboard, end: true },
  { label: "Knowledge Base", to: ROUTES.KNOWLEDGE_BASE, icon: BookOpenText },
  { label: "Leads", to: ROUTES.LEADS, icon: UsersRound },
  { label: "Follow-up", to: ROUTES.FOLLOWUPS, icon: MessageSquareMore },
  { label: "Settings", to: ROUTES.SETTINGS, icon: Settings2 },
  { label: "Widget Preview", to: ROUTES.WIDGET_PREVIEW, icon: BotMessageSquare },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { logout } = useAuth();
  const mockModules = enabledMockModules();
  const modeLabel = mockModules.length ? "Hybrid mock/API mode" : "API live mode";
  const modeDescription = mockModules.length
    ? `Mock: ${mockModules.join(", ")}. Có thể tắt từng module bằng env.`
    : "Tất cả module đang gọi API backend.";
  return (
    <>
      {mobileOpen ? <button aria-label="Đóng menu" className="fixed inset-0 z-30 bg-ink/35 backdrop-blur-sm lg:hidden" onClick={onClose} /> : null}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[278px] flex-col bg-ink text-white shadow-2xl transition-transform lg:static lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-24 items-center justify-between px-6">
          <NavLink className="flex items-center gap-3" to={ROUTES.DASHBOARD} onClick={onClose}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-acid font-black text-ink">A</span>
            <span>
              <strong className="block text-sm font-black tracking-tight">AMD AI Ops</strong>
              <small className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Lead command</small>
            </span>
          </NavLink>
          <button aria-label="Đóng menu" className="rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden" onClick={onClose}><X size={19} /></button>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-4">
          <p className="mb-3 px-3 text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Operations</p>
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              end={end}
              to={to}
              onClick={onClose}
              className={({ isActive }) => `group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-bold transition ${isActive ? "bg-white text-ink shadow-lg" : "text-slate-300 hover:bg-white/[0.07] hover:text-white"}`}
            >
              {({ isActive }) => (
                <>
                  <Icon className={isActive ? "text-cyan-700" : "text-slate-500 transition group-hover:text-cyan-300"} size={18} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="m-4 rounded-3xl border border-white/10 bg-white/[0.055] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-lime-200">
            <span className="h-2 w-2 rounded-full bg-acid shadow-[0_0_0_5px_rgba(183,243,74,0.12)]" />
            {modeLabel}
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-400">{modeDescription}</p>
          <button className="mt-4 flex w-full items-center gap-2 rounded-xl px-2 py-2 text-xs font-bold text-slate-300 transition hover:bg-white/10 hover:text-white" onClick={logout}>
            <LogOut size={15} /> Đăng xuất
          </button>
        </div>
      </aside>
    </>
  );
}
