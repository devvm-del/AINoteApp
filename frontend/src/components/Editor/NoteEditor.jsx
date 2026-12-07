
import { useState, useEffect } from "react";

import {
  IoTrashOutline,
  IoTimeOutline,
  IoEllipsisHorizontal,
  IoDocumentTextOutline,
} from "react-icons/io5";

export default function NoteEditor({ note }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
  }, [note]);

  if (!note) return null;

  return (
    <section className="editor">

      <header className="editor-header">

        <div className="editor-breadcrumb">
          <IoDocumentTextOutline />
          <span>My Notes</span>
          <span className="breadcrumb-divider">/</span>
          <span className="breadcrumb-active">Editor</span>
        </div>

        <div className="editor-actions">
          <button className="icon-btn delete-btn" title="Delete">
            <IoTrashOutline />
          </button>

          <button className="icon-btn" title="More options">
            <IoEllipsisHorizontal />
          </button>
        </div>

      </header>

      <div className="editor-content">

        <div className="editor-meta">
          <span className="category-badge">
            {note.category}
          </span>

          <span className="editor-date">
            <IoTimeOutline />
            {note.date}
          </span>
        </div>

        <input
          className="note-title-input"
          type="text"
          placeholder="Untitled Note"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="editor-divider"></div>

        <textarea
          className="note-content-input"
          placeholder="Start writing your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

      </div>

      <footer className="editor-footer">
        <div className="editor-word-count">
          {content.trim() ? content.trim().split(/\s+/).length : 0} words
        </div>

        <div className="editor-status">
          <span className="status-dot"></span>
          Preview mode
        </div>
      </footer>

    </section>
  );
}
