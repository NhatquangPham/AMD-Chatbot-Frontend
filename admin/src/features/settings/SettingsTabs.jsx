import { BellRing, Bot, Cable, GitBranchPlus, ListPlus } from "lucide-react";
import { SETTING_TABS } from "../../constants/settingTabs";

const tabs = [
  { id: SETTING_TABS.CHATBOT, label: "Chatbot", icon: Bot },
  { id: SETTING_TABS.LEAD_FIELDS, label: "Lead Fields", icon: ListPlus },
  { id: SETTING_TABS.EMAIL_NOTIFICATION, label: "Email Notification", icon: BellRing },
  { id: SETTING_TABS.FOLLOWUP_RULES, label: "Follow-up Rules", icon: GitBranchPlus },
  { id: SETTING_TABS.INTEGRATIONS, label: "Integrations", icon: Cable },
];

export default function SettingsTabs({ active, onChange }) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-slate-200 px-2 pt-2">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-extrabold transition ${active === id ? "border-cyan-600 text-cyan-700" : "border-transparent text-slate-500 hover:text-slate-900"}`}
          onClick={() => onChange(id)}
        >
          <Icon size={15} /> {label}
        </button>
      ))}
    </div>
  );
}

