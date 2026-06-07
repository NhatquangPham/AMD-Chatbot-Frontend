import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import Button from "../../components/common/Button";

export default function InternalNoteEditor({ value, onSave, saving }) {
  const [note, setNote] = useState(value || "");
  useEffect(() => setNote(value || ""), [value]);

  return (
    <div>
      <textarea className="control min-h-28 resize-y" placeholder="Ghi lại context để team xử lý tiếp..." value={note} onChange={(event) => setNote(event.target.value)} />
      <div className="mt-3 flex justify-end">
        <Button icon={Save} loading={saving} onClick={() => onSave(note)}>Lưu ghi chú</Button>
      </div>
    </div>
  );
}

