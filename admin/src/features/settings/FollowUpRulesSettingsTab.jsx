import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../../components/common/Button";
import StatePanel from "../../components/common/StatePanel";
import Switch from "../../components/common/Switch";
import { labelFromKey } from "../../utils/statusHelpers";

export default function FollowUpRulesSettingsTab({ rules, onAdd, onEdit, onDelete, onToggle, onSave, saving }) {
  return (
    <div className="p-5 lg:p-7">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div><h2 className="text-lg font-extrabold text-slate-950">Automation rules</h2><p className="mt-1 text-sm text-slate-500">UI cấu hình rule; scheduler và email execution thuộc backend.</p></div>
        <Button variant="accent" icon={Plus} onClick={onAdd}>Thêm rule</Button>
      </div>
      {rules.length ? (
        <div className="table-scroll rounded-2xl border border-slate-200">
          <table>
            <thead><tr><th>Active</th><th>Trigger</th><th>Delay</th><th>Action</th><th>Template</th><th /></tr></thead>
            <tbody>
              {rules.map((rule) => (
                <tr key={rule.id}>
                  <td><Switch checked={rule.is_active} onChange={() => onToggle(rule.id)} /></td>
                  <td><span className="font-extrabold text-slate-900">{rule.trigger_status}</span></td>
                  <td><span className="whitespace-nowrap">{rule.delay_days} ngày</span></td>
                  <td><span className="whitespace-nowrap font-semibold">{labelFromKey(rule.action_type)}</span></td>
                  <td><p className="max-w-xs truncate text-xs text-slate-500">{rule.template}</p></td>
                  <td><div className="flex gap-1"><Button size="sm" variant="ghost" icon={Pencil} onClick={() => onEdit(rule)}>Sửa</Button><Button size="sm" variant="danger" icon={Trash2} onClick={() => onDelete(rule.id)}>Xóa</Button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <StatePanel title="Chưa có follow-up rule" description="Thêm rule để backend scheduler có cấu hình tạo job khi lead đổi trạng thái." actionLabel="Thêm rule" onAction={onAdd} />
      )}
      <Button className="mt-5" loading={saving} onClick={onSave}>Lưu Follow-up Rules</Button>
    </div>
  );
}
