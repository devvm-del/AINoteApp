import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar/Sidebar";
import NoteEditor from "./components/Notes/NoteEditor";
import EmptyState from "./components/EmptyState";

import * as api from "./api";

import "./style/global.css";

function App() {

  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const activeNote = notes.find((note) => note.id === activeNoteId) || null;

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    api
      .listNotes()
      .then((data) => {
        setNotes(data);
        if (data.length > 0) setActiveNoteId(data[0].id);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleNewNote = async () => {
    setError("");
    try {
      const note = await api.createNote({ title: "Untitled Note", content: "" });
      setNotes((prev) => [note, ...prev]);
      setActiveNoteId(note.id);
      setSearch("");
      setMobileOpen(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSelectNote = (note) => {
    setActiveNoteId(note.id);
    setMobileOpen(false);
  };

  const handleSave = async (id, data) => {
    const updated = await api.updateNote(id, data);
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    return updated;
  };

  const handleDelete = async (id) => {
    await api.deleteNote(id);
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (activeNoteId === id) {
        setActiveNoteId(next.length > 0 ? next[0].id : null);
      }
      return next;
    });
  };

  return (
    <div className="app-container">

      <Sidebar
        notes={filteredNotes}
        activeNote={activeNote}
        onSelectNote={handleSelectNote}
        onNewNote={handleNewNote}
        search={search}
        setSearch={setSearch}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">

        {error && (
          <div className="error-banner" role="alert">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <h3>Loading your notes</h3>
            <p>Please wait while we prepare your workspace...</p>
          </div>
        ) : activeNote ? (
          <NoteEditor
            key={activeNote.id}
            note={activeNote}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        ) : (
          <EmptyState />
        )}

      </main>

    </div>
  );
}

export default App;
