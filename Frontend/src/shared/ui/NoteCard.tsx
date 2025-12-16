import React from "react";
import { Note } from "../../entities/note/model/note.types";

export const NoteCard = ({ note, onDelete }: { note: Note; onDelete: (id: string) => void }) => (
  <div className="note-card">
    <h3>{note.title}</h3>
    <p>{note.body}</p>
    <small>{note.category}</small>
    <button onClick={() => onDelete(note.id)}>Delete</button>
  </div>
);
