import { Send } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, disabled }) {
  return (
    <form className="flex items-center gap-2 border-t border-slate-100 p-3" onSubmit={(event) => { event.preventDefault(); onSend(); }}>
      <input className="min-w-0 flex-1 rounded-xl bg-slate-100 px-3 py-2.5 text-xs outline-none focus:ring-2 focus:ring-cyan-500/20" placeholder="Nhập câu hỏi..." value={value} onChange={(event) => onChange(event.target.value)} />
      <button aria-label="Gửi" className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-acid disabled:opacity-40" disabled={disabled || !value.trim()} type="submit"><Send size={15} /></button>
    </form>
  );
}

