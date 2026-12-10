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

        <small>
          {new Date(note.created_at).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </small>
      </div>
    </div>
  );
}
