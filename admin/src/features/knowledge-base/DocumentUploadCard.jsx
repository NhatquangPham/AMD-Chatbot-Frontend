import { useRef, useState } from "react";
import { FileText, UploadCloud } from "lucide-react";
import Button from "../../components/common/Button";
import { ACCEPTED_DOCUMENT_TYPES, isAcceptedDocument } from "../../utils/fileHelpers";

export default function DocumentUploadCard({ onUpload, uploading }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  const useFiles = (files) => {
    const file = files?.[0];
    if (!file) return;
    if (!isAcceptedDocument(file.name)) {
      setError(`Chỉ hỗ trợ ${ACCEPTED_DOCUMENT_TYPES.join(", ")}`);
      return;
    }
    setError("");
    onUpload(file);
  };

  return (
    <section
      className="surface relative overflow-hidden border-cyan-200 bg-gradient-to-br from-cyan-50 via-white to-lime-50 p-6"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        useFiles(event.dataTransfer.files);
      }}
    >
      <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-cyan-200/35 blur-2xl" />
      <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-acid"><UploadCloud size={21} /></span>
          <div>
            <h2 className="font-extrabold text-slate-950">Nạp tri thức mới</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">Kéo file vào đây hoặc chọn từ máy. Backend sẽ ingest và index sau khi kết nối.</p>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              <FileText size={13} /> PDF, DOCX, TXT, MD
            </div>
          </div>
        </div>
        <Button variant="accent" loading={uploading} onClick={() => inputRef.current?.click()}>Chọn tài liệu</Button>
        <input ref={inputRef} className="hidden" type="file" accept={ACCEPTED_DOCUMENT_TYPES.join(",")} onChange={(event) => useFiles(event.target.files)} />
      </div>
      {error ? <p className="relative mt-3 text-xs font-bold text-rose-600">{error}</p> : null}
    </section>
  );
}

