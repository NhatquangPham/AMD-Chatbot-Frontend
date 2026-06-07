import Button from "./Button";
import Modal from "./Modal";

export default function ConfirmDialog({ open, title = "Xác nhận thao tác", description, confirmLabel = "Xác nhận", danger = false, onCancel, onConfirm }) {
  return (
    <Modal open={open} title={title} description={description} onClose={onCancel}>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>Hủy</Button>
        <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

