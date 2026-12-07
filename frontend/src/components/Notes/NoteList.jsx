
import NoteItem from "./NoteItem";
import EmptyState from "../EmptyState";

export default function NoteList({
  notes,
  activeNote,
  onSelectNote,
}) {
  if (notes.length === 0) {
    return <EmptyState type="search" />;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          active={activeNote?.id === note.id}
          onClick={() => onSelectNote(note)}
        />
      ))}
    </div>
  );
}
