import { ArrowDownUp, Search } from "lucide-react";
import { LEAD_STATUS_OPTIONS } from "../../constants/leadStatus";

export default function LeadFilterBar({ search, status, sort, onSearch, onStatus, onSort }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row">
      <label className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input className="control pl-10" placeholder="Tìm tên, email, số điện thoại, loại dự án..." value={search} onChange={(event) => onSearch(event.target.value)} />
      </label>
      <select className="control sm:w-48" value={status} onChange={(event) => onStatus(event.target.value)}>
        <option value="ALL">Tất cả status</option>
        {LEAD_STATUS_OPTIONS.map((option) => <option key={option}>{option}</option>)}
      </select>
      <label className="relative sm:w-52">
        <ArrowDownUp className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
        <select className="control pl-10" value={sort} onChange={(event) => onSort(event.target.value)}>
          <option value="newest">Mới nhất trước</option>
          <option value="oldest">Cũ nhất trước</option>
        </select>
      </label>
    </div>
  );
}

