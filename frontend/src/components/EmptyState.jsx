
import { IoDocumentTextOutline } from "react-icons/io5";

export default function EmptyState({ type = "editor" }) {
  if (type === "search") {
    return (
      <div className="empty-notes">
        <IoDocumentTextOutline size={28} />
        <p>No notes found</p>
      </div>
    );
  }

  return (
    <div className="empty-editor">
      <div className="empty-icon">
        <IoDocumentTextOutline size={38} />
      </div>

      <h2>No note selected</h2>

      <p>
        Select a note from the sidebar to view and edit it.
      </p>
    </div>
  );
}
