import { useEffect, useState } from "react";
import Card from "../components/common/Card";
import ConfirmDialog from "../components/common/ConfirmDialog";
import PageHeader from "../components/common/PageHeader";
import StatePanel from "../components/common/StatePanel";
import ChunkPreviewModal from "../features/knowledge-base/ChunkPreviewModal";
import DocumentTable from "../features/knowledge-base/DocumentTable";
import DocumentUploadCard from "../features/knowledge-base/DocumentUploadCard";
import { deleteDocument, getDocumentChunks, listDocuments, reindexDocument, uploadDocument } from "../features/knowledge-base/documentService";
import { useConfirm } from "../hooks/useConfirm";

export default function KnowledgeBasePage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [pendingId, setPendingId] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState({ open: false, document: null, chunks: [], loading: false });
  const confirm = useConfirm();

  const refresh = async () => {
    setLoading(true);
    setError("");
    try {
      setDocuments(await listDocuments());
    } catch (refreshError) {
      setError(refreshError.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { refresh(); }, []);

  const handleUpload = async (file) => {
    setUploading(true);
    setError("");
    try {
      await uploadDocument(file);
      await refresh();
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setUploading(false);
    }
  };
  const handleDelete = async (id) => {
    const accepted = await confirm.ask({
      title: "Xóa tài liệu khỏi Knowledge Base?",
      description: "Tài liệu sẽ bị gỡ khỏi danh sách ingest. Backend cần xóa cả chunks/vector tương ứng.",
      confirmLabel: "Xóa tài liệu",
      danger: true,
    });
    if (!accepted) return;
    setPendingId(id);
    setError("");
    try {
      await deleteDocument(id);
      setDocuments((items) => items.filter((item) => item.id !== id));
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setPendingId("");
    }
  };
  const handleReindex = async (id) => {
    setPendingId(id);
    setError("");
    try {
      const updated = await reindexDocument(id);
      setDocuments((items) => items.map((item) => item.id === id ? updated : item));
    } catch (reindexError) {
      setError(reindexError.message);
    } finally {
      setPendingId("");
    }
  };
  const handlePreview = async (document) => {
    setPreview({ open: true, document, chunks: [], loading: true });
    try {
      const chunks = await getDocumentChunks(document.id);
      setPreview((current) => {
        if (!current.open || current.document?.id !== document.id) return current; // 
        return { open: true, document, chunks, loading: false };
      });
    } catch (previewError) {
      setPreview((current) => {
        if (!current.open || current.document?.id !== document.id) return current;
        return { open: true, document, chunks: [previewError.message], loading: false };
      });
    }
  };

  return (
    <>
      <PageHeader eyebrow="Knowledge operations" title="Knowledge Base" description="Quản lý nguồn tri thức mà RAG sẽ dùng để trả lời FAQ. Ingest và vector storage thật thuộc backend." />
      <DocumentUploadCard uploading={uploading} onUpload={handleUpload} />
      <Card className="mt-5 overflow-hidden">
        <div className="border-b border-slate-100 p-5"><h2 className="font-extrabold text-slate-950">Tài liệu đã upload</h2><p className="mt-1 text-xs text-slate-400">{documents.length} tài liệu trong mock workspace</p></div>
        {error ? <div className="p-5"><StatePanel type="error" title="Không tải được Knowledge Base" description={error} actionLabel="Thử lại" onAction={refresh} /></div> : null}
        {!error && loading ? <div className="p-5"><StatePanel type="loading" title="Đang tải tài liệu" description="Đồng bộ danh sách Knowledge Base..." /></div> : null}
        {!error && !loading && documents.length ? <DocumentTable documents={documents} pendingId={pendingId} onDelete={handleDelete} onPreview={handlePreview} onReindex={handleReindex} /> : null}
        {!error && !loading && !documents.length ? <div className="p-5"><StatePanel title="Knowledge Base đang trống" description="Upload tài liệu đầu tiên để bắt đầu." /></div> : null}
      </Card>
      <ChunkPreviewModal {...preview} onClose={() => setPreview((value) => ({ ...value, open: false }))} />
      <ConfirmDialog open={Boolean(confirm.request)} {...confirm.request} onCancel={confirm.cancel} onConfirm={confirm.confirm} />
    </>
  );
}
