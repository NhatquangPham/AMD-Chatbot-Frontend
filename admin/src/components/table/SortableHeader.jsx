import { ArrowDownUp } from "lucide-react";

export default function SortableHeader({ children, active, direction, onClick }) {
  return (
    <button className={`inline-flex items-center gap-1.5 font-black uppercase tracking-wider ${active ? "text-cyan-700" : "text-slate-500"}`} onClick={onClick}>
      {children} <ArrowDownUp size={12} />
      {active ? <span className="sr-only">Sort {direction}</span> : null}
    </button>
  );
}

