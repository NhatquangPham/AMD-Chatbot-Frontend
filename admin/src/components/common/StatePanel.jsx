import { AlertCircle, Inbox, LoaderCircle } from "lucide-react";
import Button from "./Button";

export default function StatePanel({ type = "empty", title, description, actionLabel, onAction }) {
  const Icon = type === "loading" ? LoaderCircle : type === "error" ? AlertCircle : Inbox;
  return (
    <div className="flex min-h-60 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">
      <span className={`mb-4 rounded-2xl bg-white p-3 text-cyan-700 shadow-sm ${type === "loading" ? "animate-spin" : ""}`}>
        <Icon size={23} />
      </span>
      <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-md text-sm leading-6 text-slate-500">{description}</p>
      {actionLabel ? <Button className="mt-4" variant="secondary" onClick={onAction}>{actionLabel}</Button> : null}
    </div>
  );
}

