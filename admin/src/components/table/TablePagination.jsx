import Button from "../common/Button";

export default function TablePagination({ page, totalPages, onPageChange }) {
  return (
    <div className="flex items-center justify-between border-t border-slate-100 p-4 text-xs font-bold text-slate-500">
      <span>Trang {page} / {totalPages}</span>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Trước</Button>
        <Button size="sm" variant="secondary" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Sau</Button>
      </div>
    </div>
  );
}

