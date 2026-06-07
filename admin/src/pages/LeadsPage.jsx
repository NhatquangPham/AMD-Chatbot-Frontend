import { useCallback, useEffect, useMemo, useState } from "react";
import Card from "../components/common/Card";
import PageHeader from "../components/common/PageHeader";
import StatePanel from "../components/common/StatePanel";
import LeadFilterBar from "../features/leads/LeadFilterBar";
import LeadTable from "../features/leads/LeadTable";
import { listLeads } from "../features/leads/leadService";
import { useDebounce } from "../hooks/useDebounce";

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [sort, setSort] = useState("newest");
  const debouncedSearch = useDebounce(search);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setLeads(await listLeads({ search: debouncedSearch, status, sort, page: 1, limit: 100 }));
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, sort, status]);

  useEffect(() => { refresh(); }, [refresh]);

  const filtered = useMemo(() => leads.filter((lead) => {
    const haystack = `${lead.name} ${lead.contact} ${lead.project_type} ${lead.id}`.toLowerCase();
    return (status === "ALL" || lead.status === status) && haystack.includes(debouncedSearch.toLowerCase());
  }).sort((a, b) => sort === "newest" ? new Date(b.created_at) - new Date(a.created_at) : new Date(a.created_at) - new Date(b.created_at)), [debouncedSearch, leads, sort, status]);

  return (
    <>
      <PageHeader eyebrow="Pipeline" title="Leads" description="Tìm, lọc và mở từng lead để xem context hội thoại trước khi team AMD hành động." />
      <Card className="overflow-hidden">
        <LeadFilterBar search={search} sort={sort} status={status} onSearch={setSearch} onSort={setSort} onStatus={setStatus} />
        {error ? <div className="p-5"><StatePanel type="error" title="Không tải được leads" description={error} actionLabel="Thử lại" onAction={refresh} /></div> : null}
        {!error && loading ? <div className="p-5"><StatePanel type="loading" title="Đang tải leads" description="Đồng bộ pipeline..." /></div> : null}
        {!error && !loading && filtered.length ? <LeadTable leads={filtered} /> : null}
        {!error && !loading && !filtered.length ? <div className="p-5"><StatePanel title="Không tìm thấy lead" description="Thử thay đổi từ khóa hoặc status filter." /></div> : null}
      </Card>
    </>
  );
}
