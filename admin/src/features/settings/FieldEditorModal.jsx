import { useEffect, useState } from "react";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import Modal from "../../components/common/Modal";

const emptyField = { id: "", key: "", label: "", enabled: true, requirement: "optional" };

export default function FieldEditorModal({ field, open, onClose, onSave }) {
  const [form, setForm] = useState(emptyField);
  useEffect(() => setForm(field || { ...emptyField, id: `field_${Date.now()}` }), [field, open]);
  const keyIsValid = /^[a-z][a-z0-9_]*$/.test(form.key);

  return (
    <Modal open={open} onClose={onClose} title={field ? "Sửa lead field" : "Thêm lead field"}>
      <div className="space-y-4">
        <FormField label="Key" error={form.key && !keyIsValid ? "Dùng snake_case, bắt đầu bằng chữ." : ""}>
          <input className="control" placeholder="company_size" value={form.key} onChange={(event) => setForm({ ...form, key: event.target.value.replace(/\s+/g, "_").toLowerCase() })} />
        </FormField>
        <FormField label="Label"><input className="control" placeholder="Quy mô công ty" value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value })} /></FormField>
        <FormField label="Requirement">
          <select className="control" value={form.requirement} onChange={(event) => setForm({ ...form, requirement: event.target.value })}>
            <option value="required">required</option>
            <option value="optional">optional</option>
            <option value="if_suitable">if_suitable</option>
          </select>
        </FormField>
        <div className="flex justify-end gap-2"><Button variant="secondary" onClick={onClose}>Hủy</Button><Button disabled={!keyIsValid || !form.label} onClick={() => onSave(form)}>Lưu field</Button></div>
      </div>
    </Modal>
  );
}
