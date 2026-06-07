import { Eye, FileText, RefreshCw, Trash2 } from "lucide-react";
import Button from "../../components/common/Button";
import { formatDateTime } from "../../utils/dateFormat";
import DocumentStatusBadge from "./DocumentStatusBadge";

export default function DocumentTable({ documents, pendingId, onDelete, onPreview, onReindex }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Tài liệu</th>
            <th>Upload</th>
            <th>Index status</th>
            <th>Chunks</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((document) => (
            <tr key={document.id}>
              <td>
                <div className="flex min-w-60 items-center gap-3">
                  <span className="rounded-xl bg-slate-100 p-2 text-slate-500"><FileText size={17} /></span>
                  <div>
                    <p className="font-bold text-slate-900">{document.filename}</p>
                    <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">{document.type}</p>
                  </div>
                </div>
              </td>
              <td className="whitespace-nowrap">{formatDateTime(document.uploaded_at)}</td>
              <td><DocumentStatusBadge status={document.status} /></td>
              <td><span className="font-extrabold text-slate-900">{document.chunk_count}</span></td>
              <td>
                <div className="flex justify-end gap-1.5">
                  <Button aria-label="Preview chunks" disabled={!document.chunk_count} size="sm" variant="ghost" icon={Eye} onClick={() => onPreview(document)}>Preview</Button>
                  <Button aria-label="Re-index" loading={pendingId === document.id} size="sm" variant="ghost" icon={RefreshCw} onClick={() => onReindex(document.id)}>Re-index</Button>
                  <Button aria-label="Xóa" size="sm" variant="danger" icon={Trash2} onClick={() => onDelete(document.id)}>Xóa</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

