export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-3xl">
        {eyebrow ? <p className="mb-2 text-[11px] font-black uppercase tracking-[0.22em] text-cyan-700">{eyebrow}</p> : null}
        <h1 className="text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </header>
  );
}

