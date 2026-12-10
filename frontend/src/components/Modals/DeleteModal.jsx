import { IoTrashOutline, IoCloseOutline } from "react-icons/io5";
import "../../style/global.css";

export default function DeleteModal({
  isOpen,
  onCancel,
  onConfirm,
  loading = false,
  title = "Delete Note",
  message = "Are you sure you want to delete this note? This action cannot be undone.",
}) {
  if (!isOpen) return null;

  return (
    <div className="delete-modal-overlay">
      <div className="delete-modal">

        <div className="delete-modal-icon">
          <IoTrashOutline />
        </div>

        <button
          className="delete-modal-close"
          onClick={onCancel}
          disabled={loading}
        >
          <IoCloseOutline />
        </button>

        <h2>{title}</h2>
        <p>{message}</p>

        <div className="delete-modal-actions">
          <button
            className="cancel-delete-btn"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>

          <button
            className="confirm-delete-btn"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>

      </div>
    </div>
  );
}
