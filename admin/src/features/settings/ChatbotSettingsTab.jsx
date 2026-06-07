import { ImagePlus, Save } from "lucide-react";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import { LANGUAGES } from "../../constants/languages";

export default function ChatbotSettingsTab({ value, onChange, onSave, saving }) {
  const update = (key, next) => onChange({ ...value, [key]: next });
  const updateHours = (key, next) => onChange({ ...value, working_hours: { ...value.working_hours, [key]: next } });

  return (
    <div className="grid gap-6 p-5 lg:grid-cols-[1fr_0.72fr] lg:p-7">
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Tên bot"><input className="control" value={value.bot_name} onChange={(event) => update("bot_name", event.target.value)} /></FormField>
          <FormField label="Ngôn ngữ mặc định">
            <select className="control" value={value.default_language} onChange={(event) => update("default_language", event.target.value)}>
              {Object.values(LANGUAGES).map((language) => <option key={language}>{language}</option>)}
            </select>
          </FormField>
        </div>
        <FormField label="Welcome message"><textarea className="control min-h-24" value={value.welcome_message} onChange={(event) => update("welcome_message", event.target.value)} /></FormField>
        <FormField label="Handoff information"><textarea className="control min-h-24" value={value.handoff_message} onChange={(event) => update("handoff_message", event.target.value)} /></FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Zalo number"><input className="control" value={value.zalo_number} onChange={(event) => update("zalo_number", event.target.value)} /></FormField>
          <FormField label="Calendly link"><input className="control" value={value.calendly_link} onChange={(event) => update("calendly_link", event.target.value)} /></FormField>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Bắt đầu giờ làm việc"><input className="control" type="time" value={value.working_hours.start} onChange={(event) => updateHours("start", event.target.value)} /></FormField>
          <FormField label="Kết thúc giờ làm việc"><input className="control" type="time" value={value.working_hours.end} onChange={(event) => updateHours("end", event.target.value)} /></FormField>
        </div>
        <Button icon={Save} loading={saving} onClick={onSave}>Lưu Chatbot settings</Button>
      </div>
      <aside className="rounded-3xl bg-ink p-6 text-white">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-cyan-300">Avatar & runtime concept</p>
        <div className="mt-6 flex h-36 items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/[0.05]">
          <div className="text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-acid text-xl font-black text-ink">{value.bot_name?.charAt(0) || "A"}</span>
            <button className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-cyan-200"><ImagePlus size={14} /> Upload avatar UI</button>
          </div>
        </div>
        <p className="mt-5 text-xs leading-6 text-slate-400">Frontend chỉ gửi file/config qua API. File storage và runtime persistence thuộc backend.</p>
      </aside>
    </div>
  );
}

