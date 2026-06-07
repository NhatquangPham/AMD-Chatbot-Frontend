import { useEffect, useState } from "react";
import PageHeader from "../components/common/PageHeader";
import StatePanel from "../components/common/StatePanel";
import PreviewWebsiteShell from "../features/widget-preview/PreviewWebsiteShell";
import WidgetConfigSummary from "../features/widget-preview/WidgetConfigSummary";
import { getSettings } from "../features/settings/settingsService";

export default function WidgetPreviewPage() {
  const [settings, setSettings] = useState(null);
  useEffect(() => { getSettings().then((value) => setSettings(value.chatbot)); }, []);
  if (!settings) return <StatePanel type="loading" title="Đang dựng preview" description="Đọc widget runtime settings..." />;

  return (
    <>
      <PageHeader eyebrow="Embed experience" title="Widget Preview" description="Kiểm tra bot name, welcome message và trải nghiệm chat trong một website shell giả lập." />
      <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <PreviewWebsiteShell settings={settings} />
        <div className="space-y-5">
          <WidgetConfigSummary settings={settings} />
          <section className="surface p-5"><p className="text-xs font-black uppercase tracking-wider text-cyan-700">Current runtime config</p><dl className="mt-4 space-y-3 text-xs">{[["Bot name", settings.bot_name], ["Language", settings.default_language], ["Working hours", `${settings.working_hours.start} - ${settings.working_hours.end}`], ["Zalo", settings.zalo_number]].map(([label, value]) => <div key={label} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3"><dt className="font-bold text-slate-400">{label}</dt><dd className="text-right font-extrabold text-slate-800">{value}</dd></div>)}</dl></section>
        </div>
      </div>
    </>
  );
}

