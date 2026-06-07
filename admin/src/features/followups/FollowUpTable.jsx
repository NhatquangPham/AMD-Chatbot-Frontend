import { FilePenLine } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button";
import { formatDateTime } from "../../utils/dateFormat";
import { labelFromKey } from "../../utils/statusHelpers";
import FollowUpStatusBadge from "./FollowUpStatusBadge";

export default function FollowUpTable({ followups, onEdit }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Lead</th>
            <th>Type</th>
            <th>Scheduled</th>
            <th>Status</th>
            <th>Result note</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {followups.map((item) => (
            <tr key={item.id}>
              <td>
                <Link className="font-extrabold text-slate-900 hover:text-cyan-700" to={`/leads/${item.lead_id}`}>{item.lead_name}</Link>
                <span className="mt-1 block text-xs text-slate-400">{item.id}</span>
              </td>
              <td><span className="whitespace-nowrap font-semibold">{labelFromKey(item.type)}</span></td>
              <td className="whitespace-nowrap">{formatDateTime(item.scheduled)}</td>
              <td><FollowUpStatusBadge status={item.status} /></td>
              <td><p className="max-w-sm text-xs leading-5 text-slate-500">{item.result_note || "Chưa có kết quả."}</p></td>
              <td><Button size="sm" variant="ghost" icon={FilePenLine} onClick={() => onEdit(item)}>Cập nhật</Button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

