
import { IoAddOutline, IoSearchOutline } from "react-icons/io5";
import NoteList from "../Notes/NoteList";
import "../../style/global.css";

export default function Sidebar({ notes, activeNote, onSelectNote, onNewNote }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>AI Note</span>
        </div>
      </div>

      <button className="new-note-btn" onClick={onNewNote}>
        <IoAddOutline size={21} />
        New Note
      </button>

      <NoteList
        notes={notes}
        activeNote={activeNote}
        onSelectNote={onSelectNote}
      />
    </aside>
  );
}
