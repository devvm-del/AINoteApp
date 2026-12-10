
import {
  IoSadOutline,
  IoCloseOutline,
  IoRefreshOutline,
} from "react-icons/io5";

import "../../style/global.css";

export default function AiUnavailableModal({
  isOpen,
  onClose,
  message = "The AI service is currently unavailable. Please check your connection or try again later.",
}) {
  if (!isOpen) return null;

  return (
    <div className="feedback-overlay">
      <div className="feedback-modal">

        <button className="feedback-close" onClick={onClose}>
          <IoCloseOutline />
        </button>

        <div className="feedback-icon unavailable-icon">
          <IoSadOutline />
        </div>

        <h2>AI Unavailable</h2>

        <p>{message}</p>

        <button className="feedback-primary unavailable-button" onClick={onClose}>
          <IoRefreshOutline />
          Got It
        </button>

      </div>
    </div>
  );
}
