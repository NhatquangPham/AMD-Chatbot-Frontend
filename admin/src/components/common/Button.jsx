const variants = {
  primary: "bg-ink text-white hover:bg-panel focus:ring-ink/15",
  accent: "bg-acid text-ink hover:bg-lime-300 focus:ring-lime-400/25",
  secondary: "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 focus:ring-slate-300/20",
  danger: "bg-rose-50 text-rose-700 hover:bg-rose-100 focus:ring-rose-300/20",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-950 focus:ring-slate-300/20",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  icon: Icon,
  ...props
}) {
  const sizeClass = size === "sm" ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm";

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-55 ${variants[variant]} ${sizeClass} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {Icon ? <Icon size={size === "sm" ? 15 : 17} /> : null}
      {loading ? "Đang xử lý..." : children}
    </button>
  );
}

