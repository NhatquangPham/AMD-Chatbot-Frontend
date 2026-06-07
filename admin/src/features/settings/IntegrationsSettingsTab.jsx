import { ArrowUpRight, Cable, LockKeyhole } from "lucide-react";
import Badge from "../../components/common/Badge";

export default function IntegrationsSettingsTab({ integrations }) {
  return (
    <div className="p-5 lg:p-7">
      <div className="mb-6 rounded-3xl bg-ink p-6 text-white">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-300"><LockKeyhole size={15} /> Out of scope v1</div>
        <h2 className="mt-3 text-2xl font-black tracking-tight">Integration placeholders only.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Không kết nối credential, CRM hay Zalo thật trong foundation. Các card giữ chỗ để roadmap sau v1 không phá vỡ navigation.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {integrations.map((integration) => (
          <article key={integration.id} className="rounded-3xl border border-slate-200 p-5">
            <div className="flex items-start justify-between">
              <span className="rounded-2xl bg-slate-100 p-3 text-slate-600"><Cable size={19} /></span>
              <Badge tone="slate">Coming soon</Badge>
            </div>
            <h3 className="mt-5 text-lg font-extrabold text-slate-950">{integration.name}</h3>
            <button disabled className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-slate-400">Configure later <ArrowUpRight size={14} /></button>
          </article>
        ))}
      </div>
    </div>
  );
}

