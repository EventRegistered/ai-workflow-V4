import React from "react";
import { NoteCard } from "./NoteCard";
import { Note } from "../../entities/note/model/note.types";

export const NotesList = ({ notes, onDelete }: { notes: Note[]; onDelete: (id: string) => void }) => (
  <div className="notes-list">
    {notes.map(note => (
      <NoteCard key={note.id} note={note} onDelete={onDelete} />
    ))}
  </div>
);
