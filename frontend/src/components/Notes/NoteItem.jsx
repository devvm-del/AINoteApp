
import { IoDocumentTextOutline } from "react-icons/io5";

export default function NoteItem({ note, active, onClick }) {
  return (
    <div
      className={`note-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="note-item-icon">
        <IoDocumentTextOutline size={19} />
      </div>

      <div className="note-info">
        <h4>{note.title || "Untitled Note"}</h4>

        <p>{note.content}</p>

        <small>{note.date}</small>
      </div>
    </div>
  );
}
