import { useEffect, useState } from "react";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import Modal from "../../components/common/Modal";
import { FOLLOWUP_ACTIONS } from "../../constants/followupActions";
import { LEAD_STATUS_OPTIONS } from "../../constants/leadStatus";

const emptyRule = { id: "", trigger_status: "NEW", delay_days: 1, action_type: "email_internal", template: "", is_active: true };

export default function RuleEditorModal({ rule, open, onClose, onSave }) {
  const [form, setForm] = useState(emptyRule);
  useEffect(() => setForm(rule || { ...emptyRule, id: `rule_${Date.now()}` }), [rule, open]);
  const validDelay = Number(form.delay_days) >= 0;
  return (
    <Modal open={open} onClose={onClose} title={rule ? "Sửa follow-up rule" : "Thêm follow-up rule"}>
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Trigger status"><select className="control" value={form.trigger_status} onChange={(event) => setForm({ ...form, trigger_status: event.target.value })}>{LEAD_STATUS_OPTIONS.map((status) => <option key={status}>{status}</option>)}</select></FormField>
          <FormField label="Sau số ngày" error={!validDelay ? "Delay phải lớn hơn hoặc bằng 0." : ""}><input className="control" min="0" type="number" value={form.delay_days} onChange={(event) => setForm({ ...form, delay_days: Number(event.target.value) })} /></FormField>
        </div>
        <FormField label="Action type"><select className="control" value={form.action_type} onChange={(event) => setForm({ ...form, action_type: event.target.value })}>{Object.values(FOLLOWUP_ACTIONS).map((action) => <option key={action}>{action}</option>)}</select></FormField>
        <FormField label="Template"><textarea className="control min-h-32" value={form.template} onChange={(event) => setForm({ ...form, template: event.target.value })} /></FormField>
        <div className="flex justify-end gap-2"><Button variant="secondary" onClick={onClose}>Hủy</Button><Button disabled={!validDelay || !form.template} onClick={() => onSave(form)}>Lưu rule</Button></div>
      </div>
    </Modal>
  );
}
