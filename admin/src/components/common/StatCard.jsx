import { ArrowUpRight } from "lucide-react";

export default function StatCard({ label, value, note, icon: Icon, accent = "cyan" }) {
  const colors = accent === "lime"
    ? "bg-lime-100 text-lime-800"
    : accent === "amber"
      ? "bg-amber-100 text-amber-800"
      : accent === "violet"
        ? "bg-violet-100 text-violet-800"
        : "bg-cyan-100 text-cyan-800";

  return (
    <div className="surface group p-5">
      <div className="flex items-start justify-between">
        <span className={`rounded-2xl p-3 ${colors}`}><Icon size={20} /></span>
        <ArrowUpRight className="text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-600" size={18} />
      </div>
      <p className="mt-5 text-3xl font-black tracking-[-0.05em] text-slate-950">{value}</p>
      <p className="mt-1 text-sm font-bold text-slate-700">{label}</p>
      <p className="mt-1 text-xs leading-5 text-slate-400">{note}</p>
    </div>
  );
}

