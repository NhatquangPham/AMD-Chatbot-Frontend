import { ArrowRight, Boxes, Cpu, Sparkles } from "lucide-react";
import WidgetPreviewFrame from "./WidgetPreviewFrame";

export default function PreviewWebsiteShell({ settings }) {
  return (
    <div className="relative min-h-[650px] overflow-hidden rounded-3xl border border-slate-200 bg-[#f7faf9] p-6 sm:p-10">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-acid via-cyan-400 to-violet-500" />
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-black text-ink"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink text-acid">A</span> AMD AI Solutions</div>
        <div className="hidden items-center gap-6 text-xs font-bold text-slate-500 sm:flex"><span>Solutions</span><span>Case studies</span><span>Contact</span></div>
      </nav>
      <div className="mt-20 max-w-xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-cyan-700"><Sparkles size={12} /> Demo website shell</div>
        <h2 className="mt-5 text-4xl font-black tracking-[-0.055em] text-ink sm:text-6xl">Build useful AI. Move with clarity.</h2>
        <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500">Khung website giả lập để kiểm tra widget trong bối cảnh thật, không phải landing page production.</p>
        <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-3 text-xs font-bold text-white">Khám phá giải pháp <ArrowRight size={15} /></button>
      </div>
      <div className="mt-14 grid max-w-2xl gap-3 sm:grid-cols-2">
        {[{ icon: Cpu, label: "AI Agents", text: "Tự động hóa flow có kiểm soát." }, { icon: Boxes, label: "Knowledge Systems", text: "Biến tài liệu thành hỗ trợ hữu ích." }].map(({ icon: Icon, label, text }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white/80 p-4"><Icon size={18} className="text-cyan-700" /><h3 className="mt-3 text-sm font-extrabold text-ink">{label}</h3><p className="mt-1 text-xs text-slate-400">{text}</p></div>
        ))}
      </div>
      <div className="mt-8 flex justify-center sm:absolute sm:bottom-7 sm:right-7 sm:mt-0"><WidgetPreviewFrame settings={settings} /></div>
    </div>
  );
}

