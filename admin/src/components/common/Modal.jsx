import { X } from "lucide-react";

export default function Modal({ open, title, description, children, onClose, size = "md" }) {
  if (!open) return null;

  const width = size === "lg" ? "max-w-3xl" : "max-w-lg";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button aria-label="Đóng modal" className="absolute inset-0 cursor-default bg-ink/55 backdrop-blur-sm" onClick={onClose} />
      <section className={`relative max-h-[88vh] w-full overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl ${width}`}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950">{title}</h2>
            {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
          </div>
          <button aria-label="Đóng" className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

