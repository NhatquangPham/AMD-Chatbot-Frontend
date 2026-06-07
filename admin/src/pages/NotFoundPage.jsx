import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink p-5 text-white">
      <section className="max-w-lg text-center">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-acid">404</p>
        <h1 className="mt-4 text-5xl font-black tracking-[-0.06em]">Route này chưa có trong operations map.</h1>
        <p className="mt-4 text-sm leading-7 text-slate-400">Kiểm tra lại đường dẫn hoặc quay về dashboard.</p>
        <Link className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-ink" to="/"><ArrowLeft size={15} /> Về Dashboard</Link>
      </section>
    </main>
  );
}

