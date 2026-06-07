import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import StatePanel from "../../components/common/StatePanel";
import Switch from "../../components/common/Switch";

export default function LeadFieldsSettingsTab({ fields, onAdd, onEdit, onDelete, onToggle, onSave, saving }) {
  return (
    <div className="p-5 lg:p-7">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-extrabold text-slate-950">Flexible lead fields</h2>
          <p className="mt-1 text-sm text-slate-500">AI dùng danh sách này để chọn câu hỏi phù hợp theo ngữ cảnh.</p>
        </div>
        <Button variant="accent" icon={Plus} onClick={onAdd}>Thêm field</Button>
      </div>
      {fields.length ? (
        <div className="space-y-3">
          {fields.map((field) => (
            <article key={field.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Switch checked={field.enabled} onChange={() => onToggle(field.id)} />
                <div>
                  <p className="font-extrabold text-slate-900">{field.label}</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">{field.key}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={field.requirement === "required" ? "red" : field.requirement === "if_suitable" ? "cyan" : "slate"}>{field.requirement}</Badge>
                <Button size="sm" variant="ghost" icon={Pencil} onClick={() => onEdit(field)}>Sửa</Button>
                <Button size="sm" variant="danger" icon={Trash2} onClick={() => onDelete(field.id)}>Xóa</Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <StatePanel title="Chưa có lead field" description="Thêm field để AI có danh sách thông tin cần thu thập theo context." actionLabel="Thêm field" onAction={onAdd} />
      )}
      <Button className="mt-5" loading={saving} onClick={onSave}>Lưu Lead Fields</Button>
    </div>
  );
}
