import { ArrowUpRight, CalendarClock } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDateTime, formatRelativeDate } from "../../utils/dateFormat";
import LeadStatusBadge from "./LeadStatusBadge";

export default function LeadTable({ leads }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Lead</th>
            <th>Project type</th>
            <th>Status</th>
            <th>Created</th>
            <th>Next follow-up</th>
            <th>Internal note</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>
                <Link className="group block min-w-44" to={`/leads/${lead.id}`}>
                  <span className="font-extrabold text-slate-950 group-hover:text-cyan-700">{lead.name}</span>
                  <span className="mt-1 block text-xs text-slate-400">{lead.id} · {lead.contact}</span>
                </Link>
              </td>
              <td><span className="block min-w-40 max-w-56 font-semibold text-slate-700">{lead.project_type}</span></td>
              <td><LeadStatusBadge status={lead.status} /></td>
              <td className="whitespace-nowrap">{formatDateTime(lead.created_at)}</td>
              <td>
                <div className="min-w-32">
                  <span className="flex items-center gap-1.5 font-bold text-slate-800"><CalendarClock size={14} className="text-cyan-600" /> {formatRelativeDate(lead.next_followup_at)}</span>
                  <span className="mt-1 block text-xs text-slate-400">{formatDateTime(lead.next_followup_at)}</span>
                </div>
              </td>
              <td><p className="max-w-52 truncate text-xs text-slate-500">{lead.notes}</p></td>
              <td><Link aria-label={`Mở ${lead.name}`} className="inline-flex rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-cyan-700" to={`/leads/${lead.id}`}><ArrowUpRight size={17} /></Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

