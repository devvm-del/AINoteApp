
import { useState, useEffect } from "react";

import {
  IoTrashOutline,
  IoTimeOutline,
  IoEllipsisHorizontal,
  IoDocumentTextOutline,
  IoSaveOutline,
  IoCheckmarkCircleOutline,
} from "react-icons/io5";

export default function NoteEditor({ note }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
    setSaved(true);
  }, [note]);

  if (!note) return null;
  
  const handleSave = () => {
    // Frontend preview only
    setSaved(true);
  };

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

          <button
            className="save-note-btn"
            onClick={handleSave}
            disabled={saved}
          >
            {saved ? (
              <>
                <IoCheckmarkCircleOutline />
                Saved
              </>
            ) : (
              <>
                <IoSaveOutline />
                Save Note
              </>
            )}
          </button>

        </div>

      </header>

      <div className="editor-content">

        <div className="editor-meta">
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
          onChange={(e) => {
            setTitle(e.target.value);
            setSaved(false);
          }}
        />

        <div className="editor-divider"></div>

        <textarea
          className="note-content-input"
          placeholder="Start writing your thoughts..."
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setSaved(false);
          }}
        />

      </div>

      <footer className="editor-footer">
        <button>Summarize Note</button>
        <button>Suggest Title</button>
        <button>Generate Tags</button>
        <button>Improve Writing</button>
        <button>Expand Note</button>
      </footer>

    </section>
  );
}
