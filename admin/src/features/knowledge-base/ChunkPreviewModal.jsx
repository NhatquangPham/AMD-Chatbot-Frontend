import { Braces } from "lucide-react";
import Modal from "../../components/common/Modal";
import StatePanel from "../../components/common/StatePanel";

export default function ChunkPreviewModal({ document, chunks, open, loading, onClose }) {
  return (
    <Modal open={open} onClose={onClose} size="lg" title="Chunk preview" description={document?.filename}>
      {loading ? (
        <StatePanel type="loading" title="Đang tải chunks" description="Đọc dữ liệu preview từ service..." />
      ) : chunks.length ? (
        <div className="space-y-3">
          {chunks.map((chunk, index) => (
            <article key={`${index}-${chunk.slice(0, 12)}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-cyan-700"><Braces size={14} /> Chunk {index + 1}</div>
              <p className="text-sm leading-6 text-slate-600">{chunk}</p>
            </article>
          ))}
        </div>
      ) : (
        <StatePanel title="Chưa có chunk" description="Tài liệu chưa index xong hoặc không có dữ liệu preview." />
      )}
    </Modal>
  );
}

