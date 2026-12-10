import { useState, useEffect } from "react";

import {
  IoTrashOutline,
  IoTimeOutline,
  IoDocumentTextOutline,
  IoSaveOutline,
  IoCheckmarkCircleOutline,
  IoSparklesOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";

import * as api from "../../api";

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function NoteEditor({ note, onSave, onDelete }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [aiAction, setAiAction] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
    setSaved(true);
    setAiResult(null);
    setAiError("");
  }, [note]);

  if (!note) return null;

  const handleSave = async () => {
    if (saved || saving) return;
    setSaving(true);
    try {
      await onSave(note.id, { title: title.trim() || "Untitled Note", content });
      setSaved(true);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (deleting) return;
    if (!window.confirm("Delete this note? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await onDelete(note.id);
    } catch (err) {
      setAiError(err.message);
      setDeleting(false);
    }
  };

  const runAi = async (action) => {
    if (aiAction) return;
    setAiAction(action);
    setAiError("");
    setAiResult(null);
    try {
      if (!saved) {
        await onSave(note.id, { title: title.trim() || "Untitled Note", content });
        setSaved(true);
      }
      const data =
        action === "summarize"
          ? await api.summarizeNote(note.id)
          : await api.suggestTitle(note.id);
      setAiResult(data.result);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiAction(null);
    }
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

          <button
            className="icon-btn delete-btn"
            title="Delete"
            onClick={handleDelete}
            disabled={deleting}
          >
            <IoTrashOutline />
          </button>

          <button
            className="save-note-btn"
            onClick={handleSave}
            disabled={saved || saving}
          >
            {saved ? (
              <>
                <IoCheckmarkCircleOutline />
                Saved
              </>
            ) : (
              <>
                <IoSaveOutline />
                {saving ? "Saving…" : "Save Note"}
              </>
            )}
          </button>

        </div>

      </header>

      <div className="editor-content">

        <div className="editor-meta">
          <span className="editor-date">
            <IoTimeOutline />
            {formatDate(note.created_at)}
          </span>
          {note.updated_at && note.updated_at !== note.created_at && (
            <span className="editor-date">
              (edited {formatDate(note.updated_at)})
            </span>
          )}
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

        {aiResult && (
          <div className="ai-result">
            <div className="ai-result-header">
              <IoSparklesOutline />
              <span>AI Result</span>
              <button title="Dismiss" onClick={() => setAiResult(null)}>
                <IoCloseCircleOutline />
              </button>
            </div>
            <p>{aiResult}</p>
          </div>
        )}

        {aiError && (
          <div className="ai-error" role="alert">
            {aiError}
          </div>
        )}

      </div>

      <footer className="editor-footer">
        <button
          onClick={() => runAi("summarize")}
          disabled={aiAction !== null}
        >
          <IoSparklesOutline />
          {aiAction === "summarize" ? "Summarizing…" : "Summarize Note"}
        </button>
        <button
          onClick={() => runAi("title")}
          disabled={aiAction !== null}
        >
          <IoSparklesOutline />
          {aiAction === "title" ? "Suggesting…" : "Suggest Title"}
        </button>
      </footer>

    </section>
  );
}
