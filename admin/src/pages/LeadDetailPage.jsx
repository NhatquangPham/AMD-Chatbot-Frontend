import { useEffect, useState } from "react";
import { ArrowLeft, CalendarPlus, Check, Save } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
import PageHeader from "../components/common/PageHeader";
import StatePanel from "../components/common/StatePanel";
import ChatLogViewer from "../features/leads/ChatLogViewer";
import { createFollowUp, listFollowUps } from "../features/followups/followupService";
import FollowUpHistory from "../features/leads/FollowUpHistory";
import InternalNoteEditor from "../features/leads/InternalNoteEditor";
import LeadInfoPanel from "../features/leads/LeadInfoPanel";
import LeadStatusSelect from "../features/leads/LeadStatusSelect";
import { getLead, updateLeadNotes, updateLeadStatus } from "../features/leads/leadService";

export default function LeadDetailPage() {
  const { leadId } = useParams();
  const [lead, setLead] = useState(null);
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [manual, setManual] = useState({ type: "email_customer", scheduled: "" });
  const updateManualScheduled = (event) => setManual((current) => ({ ...current, scheduled: event.target.value }));

  useEffect(() => {
    setLoading(true);
    setError("");
    Promise.all([getLead(leadId), listFollowUps({ lead_id: leadId })]).then(([leadData, followupData]) => {
      setLead(leadData);
      setFollowups(followupData);
      setLoading(false);
    }).catch((loadError) => {
      setError(loadError.message);
      setLoading(false);
    });
  }, [leadId]);

  const changeStatus = async (status) => {
    setSaving("status");
    setError("");
    try {
      setLead(await updateLeadStatus(leadId, status));
      setFollowups(await listFollowUps({ lead_id: leadId }));
      setNotice("Đã cập nhật trạng thái lead. Follow-up queue đã được đồng bộ lại.");
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving("");
    }
  };
  const saveNotes = async (notes) => {
    setSaving("notes");
    setError("");
    try {
      setLead(await updateLeadNotes(leadId, notes));
      setNotice("Đã lưu ghi chú nội bộ.");
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving("");
    }
  };
  const createManualFollowUp = async () => {
    setSaving("manual-followup");
    setError("");
    try {
      const created = await createFollowUp({
        lead_id: lead.id,
        lead_name: lead.name,
        type: manual.type,
        scheduled: manual.scheduled,
      });
      setFollowups((items) => [created, ...items]);
      setManual({ type: "email_customer", scheduled: "" });
      setNotice("Đã tạo follow-up job. Khi backend scheduler sẵn sàng, job này sẽ được xử lý theo thời gian đã đặt.");
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving("");
    }
  };

  if (loading) return <StatePanel type="loading" title="Đang mở lead" description="Tải profile, chat log và lịch sử follow-up..." />;
  if (!lead) return <StatePanel type="error" title="Không tìm thấy lead" description={error || "Lead ID không tồn tại."} actionLabel="Về danh sách leads" onAction={() => window.history.back()} />;

  return (
    <>
      <Link className="mb-5 inline-flex items-center gap-2 text-xs font-extrabold text-slate-500 hover:text-cyan-700" to="/leads"><ArrowLeft size={15} /> Quay lại Leads</Link>
      <PageHeader eyebrow={lead.id} title={lead.name} description={`${lead.project_type} · ${lead.contact}`} actions={<div className="w-48"><LeadStatusSelect disabled={saving === "status"} value={lead.status} onChange={changeStatus} /></div>} />
      {error ? <div className="mb-5"><StatePanel type="error" title="Không lưu được thay đổi" description={error} /></div> : null}
      {notice ? <div className="mb-5 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700"><Check size={15} /> {notice}</div> : null}
      <div className="grid gap-5 xl:grid-cols-[0.72fr_1.28fr]">
        <div className="space-y-5">
          <LeadInfoPanel lead={lead} />
          <Card className="p-5">
            <h2 className="text-base font-extrabold text-slate-950">Internal notes</h2>
            <p className="mb-4 mt-1 text-xs text-slate-400">Chỉ team AMD nhìn thấy.</p>
            <InternalNoteEditor saving={saving === "notes"} value={lead.notes} onSave={saveNotes} />
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2"><CalendarPlus size={17} className="text-cyan-700" /><h2 className="text-base font-extrabold text-slate-950">Manual follow-up override</h2></div>
            <p className="mt-1 text-xs leading-5 text-slate-400">Tạo job follow-up thủ công qua API-ready hook. Scheduler/email execution thật thuộc backend.</p>
            <div className="mt-4 grid gap-3">
              <select className="control" value={manual.type} onChange={(event) => setManual({ ...manual, type: event.target.value })}><option value="email_customer">email_customer</option><option value="email_internal">email_internal</option><option value="reminder_internal">reminder_internal</option></select>
              <input aria-label="Thời gian follow-up" className="control" type="datetime-local" value={manual.scheduled} onInput={updateManualScheduled} onChange={updateManualScheduled} />
              <Button icon={Save} disabled={!manual.scheduled} loading={saving === "manual-followup"} variant="secondary" onClick={createManualFollowUp}>Tạo follow-up job</Button>
            </div>
          </Card>
        </div>
        <div className="space-y-5">
          <Card className="p-5">
            <div className="mb-4"><h2 className="text-base font-extrabold text-slate-950">Conversation context</h2><p className="mt-1 text-xs text-slate-400">Toàn bộ chat log cần thiết để sales tiếp quản tự nhiên.</p></div>
            <ChatLogViewer messages={lead.chat_log} />
          </Card>
          <Card className="p-5">
            <div className="mb-4"><h2 className="text-base font-extrabold text-slate-950">Follow-up history</h2><p className="mt-1 text-xs text-slate-400">Job đã lên lịch, gửi hoặc hủy.</p></div>
            <FollowUpHistory followups={followups} />
          </Card>
        </div>
      </div>
    </>
  );
}
