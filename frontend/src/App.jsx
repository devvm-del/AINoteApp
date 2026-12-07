
import { useState } from "react";

import Sidebar from "./components/Sidebar/Sidebar";
import NoteEditor from "./components/Notes/NoteEditor";
import EmptyState from "./components/EmptyState";

import { dummyNotes } from "./data/dummyNotes";

import "./style/global.css";

function App() {
  const [notes, setNotes] = useState(dummyNotes);
  const [activeNote, setActiveNote] = useState(dummyNotes[0]);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Filter notes for the sidebar
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  // Create a temporary frontend note
  const handleNewNote = () => {
    const newNote = {
      id: Date.now(),
      title: "Untitled Note",
      content: "",
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      category: "Personal",
    };

    setNotes((prev) => [newNote, ...prev]);
    setActiveNote(newNote);
    setSearch("");
    setMobileOpen(false);
  };

  return (
    <div className="app-container">

      <Sidebar
        notes={filteredNotes}
        activeNote={activeNote}
        onSelectNote={(note) => {
          setActiveNote(note);
          setMobileOpen(false);
        }}
        onNewNote={handleNewNote}
        search={search}
        setSearch={setSearch}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">

        {activeNote ? (
          <NoteEditor note={activeNote} />
        ) : (
          <EmptyState />
        )}

      </main>

    </div>
  );
}

export default App;
