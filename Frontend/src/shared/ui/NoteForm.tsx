import React, { useState } from "react";
import { CreateNoteDto } from "../../entities/note/model/note.types";

export const NoteForm = ({ onSubmit }: { onSubmit: (data: CreateNoteDto) => void }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, body, category });
    setTitle(""); setBody(""); setCategory("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <textarea placeholder="Body" value={body} onChange={e => setBody(e.target.value)} required />
      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <button type="submit">Add Note</button>
    </form>
  );
};
