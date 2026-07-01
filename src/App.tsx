import { useEffect, useState } from "react";
import type { Note } from "./types/note";
import { createNote, deleteNote, getNotes } from "./services/notes.service";
import "./App.css";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const loadNotes = async () => {
    const data = await getNotes();
    setNotes(data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await createNote(title, content);
      setTitle("");
      setContent("");
      await loadNotes();
    } catch (error: any) {
      if (error.response?.status === 422) {
        setError("Error de validación: el título y contenido son requeridos.");
      } else {
        setError("Ocurrió un error al guardar la nota.");
      }
    }
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("¿Eliminar nota?");
    if (!confirmDelete) return;

    await deleteNote(id);
    await loadNotes();
  };

  return (
    <main>
      <h1>Notes API</h1>

      <form data-cy="note-form" onSubmit={handleSubmit}>
        <input
          data-cy="title-input"
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          data-cy="content-input"
          placeholder="Contenido"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button data-cy="save-button" type="submit">
          Guardar
        </button>
      </form>

      {error && <p data-cy="error-message">{error}</p>}

      <section data-cy="notes-list">
        {notes.map((note) => (
          <article data-cy="note-item" key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.content}</p>

            <button
              data-cy="delete-button"
              type="button"
              onClick={() => handleDelete(note.id)}
            >
              Eliminar
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;