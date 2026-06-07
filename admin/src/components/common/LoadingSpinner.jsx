export default function LoadingSpinner({ label = "Đang tải" }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-500">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-cyan-600" />
      {label}
    </span>
  );
}

