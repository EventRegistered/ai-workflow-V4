import { useState, useEffect } from "react";
import { notesApi } from "../../../entities/note/api/notes.api";
import { Note, CreateNoteDto } from "../../../entities/note/model/note.types";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    notesApi.list().then(setNotes).finally(() => setLoading(false));
  }, []);

  return {
    notes,
    loading,
    create: async (data: CreateNoteDto) => {
      const note = await notesApi.create(data);
      setNotes(prev => [note, ...prev]);
    },
    update: async (id: string, data: Partial<CreateNoteDto>) => {
      const updated = await notesApi.update(id, data);
      setNotes(prev => prev.map(n => (n.id === id ? updated : n)));
    },
    remove: async (id: string) => {
      await notesApi.remove(id);
      setNotes(prev => prev.filter(n => n.id !== id));
    },
  };
}
