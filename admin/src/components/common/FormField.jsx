export default function FormField({ label, hint, error, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-600">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-xs font-bold leading-5 text-rose-600">{error}</span> : null}
      {!error && hint ? <span className="mt-1.5 block text-xs leading-5 text-slate-400">{hint}</span> : null}
    </label>
  );
}
