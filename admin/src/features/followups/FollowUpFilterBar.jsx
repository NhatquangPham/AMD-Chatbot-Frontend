import { CalendarClock, Search } from "lucide-react";
import { FOLLOWUP_STATUS_OPTIONS } from "../../constants/followupStatus";

export default function FollowUpFilterBar({ search, status, onSearch, onStatus }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row">
      <label className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input className="control pl-10" placeholder="Tìm lead hoặc follow-up ID..." value={search} onChange={(event) => onSearch(event.target.value)} />
      </label>
      <label className="relative sm:w-52">
        <CalendarClock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
        <select className="control pl-10" value={status} onChange={(event) => onStatus(event.target.value)}>
          <option value="ALL">Tất cả status</option>
          {FOLLOWUP_STATUS_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
    </div>
  );
}

