import { useState, useEffect, useCallback } from "react";
import * as api from "../api";

export default function useNoteEditor({ note, onSave, onDelete }) {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [saved, setSaved] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [aiAction, setAiAction] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [aiError, setAiError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showAiUnavailable, setShowAiUnavailable] = useState(false);

  // LOAD NOTE
  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
    setSaved(true);
    setAiResult(null);
    setAiError("");
  }, [note]);

  // TITLE HANDLER
  const handleTitleChange = (value) => {
    setTitle(value);
    setSaved(false);
  };

  // CONTENT HANDLER
  const handleContentChange = (value) => {
    setContent(value);
    setSaved(false);
  };

  // SAVE HANDLER
  const handleSave = async () => {
    if (!note || saved || saving) return;

    setSaving(true);
    setAiError("");

    try {
      await onSave(note.id, {
        title: title.trim() || "Untitled Note",
        content,
      });

      setSaved(true);
      setSuccessMessage("Your note has been saved successfully.");
      setShowSuccess(true);

    } catch (error) {
      setAiError(error.message);
      throw error;

    } finally {
      setSaving(false);
    }
  };

  // DELETE HANDLER
  const handleDelete = async () => {
    if (!note || deleting) return;

    setDeleting(true);
    setAiError("");

    try {
      await onDelete(note.id);
      setShowDeleteModal(false);

    } catch (error) {
      setAiError(error.message);

    } finally {
      setDeleting(false);
    }
  };

  // AI HANDLER
  const runAi = async (action) => {
    if (!note || aiAction) return;

    setAiAction(action);
    setAiError("");
    setAiResult(null);
    setShowAiUnavailable(false);

    try {
      if (!saved) {
        await onSave(note.id, {
          title: title.trim() || "Untitled Note",
          content,
        });

        setSaved(true);
      }

      // Execute AI action
      const data =
        action === "summarize"
          ? await api.summarizeNote(note.id)
          : await api.suggestTitle(note.id);

      if (!data?.result) {
        throw new Error("The AI service returned an empty response.");
      }

      setAiResult(data.result);

    } catch (error) {
      console.error("AI Error:", error);

      setAiError(
        error.message || "The AI service is currently unavailable."
      );

      setShowAiUnavailable(true);

    } finally {
      setAiAction(null);
    }
  };

  return {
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
  };
}
