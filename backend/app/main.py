import httpx
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session
from dotenv import load_dotenv

from .ai import AIUnavailable, OLLAMA_URL, ask_ai
from .database import Base, engine, get_db
from .models import Note
from .schemas import NoteCreate, NoteOut, NoteUpdate
load_dotenv()

app = FastAPI(title="AI Notes API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


@app.get("/api/health")
async def health(db: Session = Depends(get_db)):
    db_status = "ok"
    try:
        db.execute(text("SELECT 1"))
    except Exception:
        db_status = "error"

    ai_status = "ok"
    try:
        async with httpx.AsyncClient(timeout=3) as client:
            response = await client.get(f"{OLLAMA_URL}/api/tags")
            response.raise_for_status()
            if not response.json().get("models"):
                ai_status = "no model pulled"
    except Exception:
        ai_status = "unavailable"

    return {"db": db_status, "ai": ai_status}


@app.get("/api/notes", response_model=list[NoteOut])
def list_notes(db: Session = Depends(get_db)):
    return db.query(Note).order_by(Note.created_at.desc()).all()


@app.post("/api/notes", response_model=NoteOut, status_code=status.HTTP_201_CREATED)
def create_note(note: NoteCreate, db: Session = Depends(get_db)):
    db_note = Note(title=note.title, content=note.content)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note


@app.get("/api/notes/{note_id}", response_model=NoteOut)
def get_note(note_id: int, db: Session = Depends(get_db)):
    db_note = db.get(Note, note_id)
    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return db_note


@app.put("/api/notes/{note_id}", response_model=NoteOut)
def update_note(note_id: int, note: NoteUpdate, db: Session = Depends(get_db)):
    db_note = db.get(Note, note_id)
    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    if note.title is not None:
        db_note.title = note.title
    if note.content is not None:
        db_note.content = note.content
    db.commit()
    db.refresh(db_note)
    return db_note


@app.delete("/api/notes/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(note_id: int, db: Session = Depends(get_db)):
    db_note = db.get(Note, note_id)
    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    db.delete(db_note)
    db.commit()


async def run_ai(note: Note, instruction: str) -> dict:
    try:
        result = await ask_ai(f"{instruction}\n\n{note.content}")
        return {"ok": True, "result": result}
    except AIUnavailable as exc:
        raise HTTPException(status_code=503, detail=str(exc))


@app.post("/api/notes/{note_id}/summarize")
async def summarize_note(note_id: int, db: Session = Depends(get_db)):
    db_note = db.get(Note, note_id)
    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return await run_ai(db_note, "Summarize this note in 1-3 sentences:")


@app.post("/api/notes/{note_id}/title")
async def suggest_title(note_id: int, db: Session = Depends(get_db)):
    db_note = db.get(Note, note_id)
    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return await run_ai(db_note, "Suggest a short title (max 8 words) for this note:")
