import { Outlet } from "react-router-dom";
import { Bot, Braces, ShieldCheck, Sparkles } from "lucide-react";

const points = [
  { icon: Bot, label: "Lead qualification tự nhiên" },
  { icon: Braces, label: "Runtime settings, không sửa code" },
  { icon: ShieldCheck, label: "Vận hành tập trung, có kiểm soát" },
];

export default function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-mist lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-cyan-200">
            <Sparkles size={14} /> AMD AI Solutions
          </div>
          <h1 className="mt-10 max-w-xl text-6xl font-black leading-[0.98] tracking-[-0.06em]">
            One calm place to move every AI lead forward.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-300">
            Vận hành knowledge base, lead và follow-up của website chatbot trong một giao diện rõ ràng.
          </p>
        </div>
        <div className="relative grid gap-3">
          {points.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
              <span className="rounded-xl bg-acid p-2 text-ink"><Icon size={18} /></span>
              <span className="text-sm font-bold text-slate-100">{label}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="flex items-center justify-center p-5 sm:p-10">
        <Outlet />
      </section>
    </main>
  );
}

