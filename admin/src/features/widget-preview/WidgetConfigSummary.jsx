import { Code2, Copy } from "lucide-react";
import Button from "../../components/common/Button";

export default function WidgetConfigSummary({ settings }) {
  const snippet = `<script>
  window.AMDChatbotConfig = {
    apiBaseUrl: "http://localhost:8000/api",
    position: "bottom-right",
    language: "${settings.default_language}",
    botName: "${settings.bot_name}"
  };
</script>
<script src="/chatbot-widget.js"></script>`;

  return (
    <section className="surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div><p className="flex items-center gap-2 text-sm font-extrabold text-slate-950"><Code2 size={17} className="text-cyan-700" /> Embed snippet</p><p className="mt-1 text-xs text-slate-400">Dùng sau khi build widget.</p></div>
        <Button size="sm" variant="secondary" icon={Copy} onClick={() => navigator.clipboard?.writeText(snippet)}>Copy</Button>
      </div>
      <pre className="mt-4 overflow-x-auto rounded-2xl bg-ink p-4 text-[11px] leading-5 text-cyan-100"><code>{snippet}</code></pre>
    </section>
  );
}

