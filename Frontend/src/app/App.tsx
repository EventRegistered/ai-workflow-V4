import React from "react";
import { useNotes } from "../features/notes/hooks/useNotes";
import { NoteForm } from "../shared/ui/NoteForm";
import { NotesList } from "../shared/ui/NotesList";

export const App = () => {
  const { notes, create, remove, loading } = useNotes();

  return (
    <div>
      <h1>My Notes</h1>
      <NoteForm onSubmit={create} />
      {loading ? <p>Loading...</p> : <NotesList notes={notes} onDelete={remove} />}
    </div>
  );
};
