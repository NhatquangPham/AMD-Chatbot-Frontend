import { useEffect, useMemo, useState } from "react";
import Card from "../components/common/Card";
import PageHeader from "../components/common/PageHeader";
import StatePanel from "../components/common/StatePanel";
import FollowUpFilterBar from "../features/followups/FollowUpFilterBar";
import FollowUpResultEditor from "../features/followups/FollowUpResultEditor";
import FollowUpTable from "../features/followups/FollowUpTable";
import { listFollowUps, updateFollowUpResult } from "../features/followups/followupService";

export default function FollowUpPage() {
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const refresh = async () => {
    setLoading(true);
    setError("");
    try {
      setFollowups(await listFollowUps({ status: status === "ALL" ? undefined : status, search }));
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);
  const filtered = useMemo(() => followups.filter((item) => {
    const matchesStatus = status === "ALL" || item.status === status;
    const matchesSearch = `${item.id} ${item.lead_name}`.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  }), [followups, search, status]);

  const saveResult = async (payload) => {
    setSaving(true);
    setError("");
    try {
      const updated = await updateFollowUpResult(editing.id, payload);
      setFollowups((items) => items.map((item) => item.id === updated.id ? updated : item));
      setEditing(null);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Scheduled touchpoints" title="Follow-up Management" description="Theo dõi job theo status và ghi lại kết quả. Scheduler/email execution thuộc backend." />
      <Card className="overflow-hidden">
        <FollowUpFilterBar search={search} status={status} onSearch={setSearch} onStatus={setStatus} />
        {error ? <div className="p-5"><StatePanel type="error" title="Không tải được follow-ups" description={error} actionLabel="Thử lại" onAction={refresh} /></div> : null}
        {!error && loading ? <div className="p-5"><StatePanel type="loading" title="Đang tải follow-ups" description="Đồng bộ queue..." /></div> : null}
        {!error && !loading && filtered.length ? <FollowUpTable followups={filtered} onEdit={setEditing} /> : null}
        {!error && !loading && !filtered.length ? <div className="p-5"><StatePanel title="Không có follow-up phù hợp" description="Thử thay đổi filter hoặc từ khóa." /></div> : null}
      </Card>
      <FollowUpResultEditor followup={editing} open={Boolean(editing)} saving={saving} onClose={() => setEditing(null)} onSave={saveResult} />
    </>
  );
}
