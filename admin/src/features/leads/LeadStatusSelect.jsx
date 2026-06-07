import { LEAD_STATUS_OPTIONS } from "../../constants/leadStatus";

export default function LeadStatusSelect({ value, onChange, disabled }) {
  return (
    <select className="control" disabled={disabled} value={value} onChange={(event) => onChange(event.target.value)}>
      {LEAD_STATUS_OPTIONS.map((status) => <option key={status}>{status}</option>)}
    </select>
  );
}

