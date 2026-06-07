import { Clock3 } from "lucide-react";
import { formatDateTime } from "../../utils/dateFormat";
import { labelFromKey } from "../../utils/statusHelpers";
import FollowUpStatusBadge from "../followups/FollowUpStatusBadge";

export default function FollowUpHistory({ followups = [] }) {
  if (!followups.length) return <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">Lead này chưa có follow-up job.</p>;
  return (
    <div className="space-y-3">
      {followups.map((item) => (
        <article key={item.id} className="flex gap-3 rounded-2xl border border-slate-200 p-4">
          <span className="rounded-xl bg-slate-100 p-2 text-slate-500"><Clock3 size={16} /></span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-slate-900">{labelFromKey(item.type)}</p>
              <FollowUpStatusBadge status={item.status} />
            </div>
            <p className="mt-1 text-xs text-slate-400">{formatDateTime(item.scheduled)}</p>
            {item.result_note ? <p className="mt-2 text-xs leading-5 text-slate-600">{item.result_note}</p> : null}
          </div>
        </article>
      ))}
    </div>
  );
}

