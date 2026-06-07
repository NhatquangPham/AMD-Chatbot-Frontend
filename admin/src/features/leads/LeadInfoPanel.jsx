import { AtSign, BriefcaseBusiness, CalendarDays, UserRound } from "lucide-react";
import Card from "../../components/common/Card";
import { formatDateTime } from "../../utils/dateFormat";
import { labelFromKey } from "../../utils/statusHelpers";

const items = [
  { key: "name", label: "Khách hàng", icon: UserRound },
  { key: "contact", label: "Liên hệ", icon: AtSign },
  { key: "project_type", label: "Loại dự án", icon: BriefcaseBusiness },
  { key: "created_at", label: "Lead created", icon: CalendarDays, format: formatDateTime },
];

export default function LeadInfoPanel({ lead }) {
  return (
    <Card className="p-5">
      <h2 className="text-base font-extrabold text-slate-950">Lead profile</h2>
      <div className="mt-5 space-y-4">
        {items.map(({ key, label, icon: Icon, format }) => (
          <div key={key} className="flex gap-3">
            <span className="mt-0.5 rounded-xl bg-slate-100 p-2 text-slate-500"><Icon size={15} /></span>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p>
              <p className="mt-1 text-sm font-bold text-slate-800">{format ? format(lead[key]) : lead[key]}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">Flexible fields</h3>
        <dl className="mt-3 space-y-3">
          {Object.entries(lead.fields || {}).map(([key, value]) => (
            <div key={key} className="rounded-2xl bg-slate-50 p-3">
              <dt className="text-[10px] font-black uppercase tracking-wide text-cyan-700">{labelFromKey(key)}</dt>
              <dd className="mt-1 text-sm font-semibold leading-5 text-slate-700">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Card>
  );
}

