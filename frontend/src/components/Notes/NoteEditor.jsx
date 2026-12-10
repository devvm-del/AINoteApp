
import {
  IoTrashOutline,
  IoTimeOutline,
  IoDocumentTextOutline,
  IoSaveOutline,
  IoCheckmarkCircleOutline,
  IoSparklesOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";

import DeleteModal from "../Modals/DeleteModal";
import SuccessModal from "../Modals/SuccessModal";
import AiUnavailableModal from "../Modals/AiUnavailableModal";

import useNoteEditor from "../../hooks/useNote";

function formatDate(iso) {
  if (!iso) return "";

  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function NoteEditor({ note, onSave, onDelete }) {

  const {
    title,
    content,
    saved,
    saving,
    deleting,
    aiAction,
    aiResult,
    aiError,

    showDeleteModal,
    showSuccess,
    successMessage,
    showAiUnavailable,

    setShowDeleteModal,
    setShowSuccess,
    setShowAiUnavailable,
    setAiResult,

    handleTitleChange,
    handleContentChange,
    handleSave,
    handleDelete,
    runAi,

  } = useNoteEditor({ note, onSave, onDelete });

  if (!note) return null;

  return (
    <section className="editor">

      {/* HEADER */}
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
            onClick={() => setShowDeleteModal(true)}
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
                {saving ? "Saving..." : "Save Note"}
              </>
            )}
          </button>

        </div>
      </header>

      {/* EDITOR CONTENT */}
      <div className="editor-content">

        <div className="editor-meta">

          <span className="editor-date">
            <IoTimeOutline />
            {formatDate(note.created_at)}
          </span>

          {note.updated_at &&
            note.updated_at !== note.created_at && (
              <span className="editor-date">
                (edited {formatDate(note.updated_at)})
              </span>
            )}

        </div>

        {/* TITLE */}
        <input
          className="note-title-input"
          type="text"
          placeholder="Untitled Note"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
        />

        <div className="editor-divider"></div>

        {/* CONTENT */}
        <textarea
          className="note-content-input"
          placeholder="Start writing your thoughts..."
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
        />

        {/* AI RESULT */}
        {aiResult && (
          <div className="ai-result">

            <div className="ai-result-header">
              <IoSparklesOutline />
              <span>AI Result</span>

              <button
                title="Dismiss"
                onClick={() => setAiResult(null)}
              >
                <IoCloseCircleOutline />
              </button>
            </div>

            <p>{aiResult}</p>
          </div>
        )}

      </div>

      {/* FOOTER / AI ACTIONS */}
      <footer className="editor-footer">

        <button
          onClick={() => runAi("summarize")}
          disabled={aiAction !== null}
        >
          <IoSparklesOutline />
          {aiAction === "summarize"
            ? "Summarizing..."
            : "Summarize Note"}
        </button>

        <button
          onClick={() => runAi("title")}
          disabled={aiAction !== null}
        >
          <IoSparklesOutline />
          {aiAction === "title"
            ? "Suggesting..."
            : "Suggest Title"}
        </button>

      </footer>

      {/* MODALS */}
      <DeleteModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />

      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Note Saved"
        message={successMessage}
      />

      <AiUnavailableModal
        isOpen={showAiUnavailable}
        onClose={() => setShowAiUnavailable(false)}
      />

    </section>
  );
}
