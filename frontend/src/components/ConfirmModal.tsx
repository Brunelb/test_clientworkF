interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-card small-modal">
        <h2>{title}</h2>
        <p>{message}</p>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>
            Annuler
          </button>

          <button className="btn-danger" onClick={onConfirm}>
            Confirmer
          </button>
        </div>
      </div>
    </div>
  );
}