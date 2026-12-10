import { IoCheckmarkCircleOutline, IoCloseOutline } from "react-icons/io5";
import "../../style/global.css";

export default function SuccessModal({
  isOpen,
  onClose,
  title = "Note Saved",
  message = "Your note has been saved successfully.",
}) {
  if (!isOpen) return null;

  return (
    <div className="feedback-overlay">
      <div className="feedback-modal">

        <button className="feedback-close" onClick={onClose}>
          <IoCloseOutline />
        </button>

        <div className="feedback-icon success-icon">
          <IoCheckmarkCircleOutline />
        </div>

        <h2>{title}</h2>
        <p>{message}</p>

        <button className="feedback-primary success-button" onClick={onClose}>
          Continue
        </button>

      </div>
    </div>
  );
}
