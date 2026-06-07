import { Save, ShieldAlert } from "lucide-react";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import Switch from "../../components/common/Switch";
import { isEmail } from "../../utils/validators";

export default function EmailNotificationSettingsTab({ value, onChange, onSave, onTest, saving, testing }) {
  const update = (key, next) => onChange({ ...value, [key]: next });
  const emailError = value.enabled && value.receiver_email && !isEmail(value.receiver_email) ? "Email không hợp lệ." : "";
  const templateError = value.enabled && value.template && (!value.template.includes("{{name}}") || !value.template.includes("{{contact}}"))
    ? "Cần có {{name}} và {{contact}}."
    : "";
  return (
    <div className="grid gap-6 p-5 lg:grid-cols-[1fr_0.7fr] lg:p-7">
      <div className="space-y-5">
        <Switch checked={value.enabled} label="Bật email notification cho lead mới" onChange={(enabled) => update("enabled", enabled)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Receiver email" error={emailError}><input className="control" type="email" value={value.receiver_email} onChange={(event) => update("receiver_email", event.target.value)} /></FormField>
          <FormField label="Provider">
            <select className="control" value={value.provider} onChange={(event) => update("provider", event.target.value)}>
              <option value="sendgrid">SendGrid</option><option value="smtp">SMTP</option>
            </select>
          </FormField>
        </div>
        <FormField label="Email template" error={templateError}><textarea className="control min-h-48 font-mono text-xs" value={value.template} onChange={(event) => update("template", event.target.value)} /></FormField>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button icon={Save} loading={saving} onClick={onSave}>Lưu Email settings</Button>
          <Button variant="secondary" loading={testing} onClick={onTest}>Gửi test notification</Button>
        </div>
      </div>
      <aside className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900"><ShieldAlert size={18} /> Không nhập secret thật</div>
        <p className="mt-2 text-xs leading-6 text-amber-800">API key, SMTP password và SendGrid credential chỉ được lưu ở backend/environment.</p>
        <p className="mt-5 text-[10px] font-black uppercase tracking-wider text-amber-700">Placeholders</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["{{name}}", "{{contact}}", "{{project_type}}", "{{timeline}}", "{{zalo_number}}"].map((item) => <code key={item} className="rounded-lg bg-white px-2 py-1 text-xs text-amber-800">{item}</code>)}
        </div>
      </aside>
    </div>
  );
}
