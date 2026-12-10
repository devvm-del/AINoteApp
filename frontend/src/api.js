const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const detail =
      typeof body.detail === "string"
        ? body.detail
        : `Request failed (${res.status})`;
    const err = new Error(detail);
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) return null;
  return res.json();
}

export function listNotes() {
  return request("/api/notes");
}

export function createNote(data) {
  return request("/api/notes", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateNote(id, data) {
  return request(`/api/notes/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteNote(id) {
  return request(`/api/notes/${id}`, {
    method: "DELETE" 
  });
}

export function summarizeNote(id) {
  return request(`/api/notes/${id}/summarize`, { 
    method: "POST" 
  });
}

export function suggestTitle(id) {
  return request(`/api/notes/${id}/title`, { 
    method: "POST" 
  });
}
