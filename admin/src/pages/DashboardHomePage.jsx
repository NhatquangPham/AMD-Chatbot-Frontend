import { useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck, Clock3, MessageCircleMore, UserRoundPlus, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/common/Card";
import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/common/StatCard";
import StatePanel from "../components/common/StatePanel";
import FollowUpStatusBadge from "../features/followups/FollowUpStatusBadge";
import { listFollowUps } from "../features/followups/followupService";
import LeadStatusBadge from "../features/leads/LeadStatusBadge";
import { listLeads } from "../features/leads/leadService";
import { listDocuments } from "../features/knowledge-base/documentService";
import { formatDateTime } from "../utils/dateFormat";

export default function DashboardHomePage() {
  const [data, setData] = useState({ leads: [], followups: [], documents: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([listLeads(), listFollowUps(), listDocuments()]).then(([leads, followups, documents]) => {
      setData({ leads, followups, documents });
      setLoading(false);
    });
  }, []);

  const stats = [
    { label: "Total leads", value: data.leads.length, note: "Từ chatbot website", icon: UsersRound, accent: "cyan" },
    { label: "New leads", value: data.leads.filter((lead) => lead.status === "NEW").length, note: "Cần phản hồi sớm", icon: UserRoundPlus, accent: "lime" },
    { label: "Pending follow-ups", value: data.followups.filter((item) => item.status === "pending").length, note: "Đang chờ scheduler", icon: Clock3, accent: "amber" },
    { label: "Documents indexed", value: data.documents.filter((item) => item.status === "ready").length, note: "Sẵn sàng cho RAG", icon: BookOpenCheck, accent: "violet" },
  ];

  return (
    <>
      <PageHeader eyebrow="Operations overview" title="Mọi tín hiệu quan trọng, trong một nhịp nhìn." description="Foundation dashboard dùng mock data theo đúng workflow của spec; chưa thêm analytics nâng cao." />
      {loading ? <StatePanel type="loading" title="Đang tổng hợp operations" description="Đọc lead, follow-up và knowledge base..." /> : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div>
          <div className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-extrabold text-slate-950">Lead mới nhất</h2><p className="mt-1 text-xs text-slate-400">Tập trung vào những lead cần hành động.</p></div><Link className="flex items-center gap-1 text-xs font-extrabold text-cyan-700" to="/leads">Xem tất cả <ArrowRight size={14} /></Link></div>
              <div className="divide-y divide-slate-100">
                {data.leads.slice(0, 4).map((lead) => <Link key={lead.id} className="flex items-center justify-between gap-3 p-4 transition hover:bg-slate-50" to={`/leads/${lead.id}`}><div className="min-w-0"><p className="truncate text-sm font-extrabold text-slate-900">{lead.name}</p><p className="mt-1 truncate text-xs text-slate-400">{lead.project_type} · {formatDateTime(lead.created_at)}</p></div><LeadStatusBadge status={lead.status} /></Link>)}
              </div>
            </Card>
            <Card className="overflow-hidden">
              <div className="border-b border-slate-100 p-5"><h2 className="font-extrabold text-slate-950">Follow-up queue</h2><p className="mt-1 text-xs text-slate-400">Các job sắp tới hoặc vừa xử lý.</p></div>
              <div className="divide-y divide-slate-100">
                {data.followups.slice(0, 4).map((item) => <div key={item.id} className="flex gap-3 p-4"><span className="rounded-xl bg-slate-100 p-2 text-slate-500"><MessageCircleMore size={16} /></span><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><p className="truncate text-xs font-extrabold text-slate-900">{item.lead_name}</p><FollowUpStatusBadge status={item.status} /></div><p className="mt-1 text-[11px] text-slate-400">{formatDateTime(item.scheduled)}</p></div></div>)}
              </div>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
