import { useEffect, useState } from "react";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import Modal from "../../components/common/Modal";
import { FOLLOWUP_STATUS_OPTIONS } from "../../constants/followupStatus";

export default function FollowUpResultEditor({ followup, open, saving, onClose, onSave }) {
  const [form, setForm] = useState({ status: "pending", result_note: "" });

  useEffect(() => {
    if (followup) setForm({ status: followup.status, result_note: followup.result_note || "" });
  }, [followup]);

  return (
    <Modal open={open} onClose={onClose} title="Cập nhật follow-up" description={followup ? `${followup.id} · ${followup.lead_name}` : ""}>
      <div className="space-y-4">
        <FormField label="Trạng thái">
          <select className="control" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
            {FOLLOWUP_STATUS_OPTIONS.map((status) => <option key={status}>{status}</option>)}
          </select>
        </FormField>
        <FormField label="Result note" hint="Ghi lại phản hồi hoặc bước xử lý tiếp theo.">
          <textarea className="control min-h-32 resize-y" value={form.result_note} onChange={(event) => setForm({ ...form, result_note: event.target.value })} />
        </FormField>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Hủy</Button>
          <Button loading={saving} onClick={() => onSave(form)}>Lưu kết quả</Button>
        </div>
      </div>
    </Modal>
  );
}

