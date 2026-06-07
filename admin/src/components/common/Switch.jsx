export default function Switch({ checked, onChange, label }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3">
      <button
        type="button"
        aria-pressed={checked}
        aria-label={label}
        className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-cyan-600" : "bg-slate-300"}`}
        onClick={() => onChange(!checked)}
      >
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${checked ? "left-6" : "left-1"}`} />
      </button>
      {label ? <span className="text-sm font-semibold text-slate-700">{label}</span> : null}
    </label>
  );
}

