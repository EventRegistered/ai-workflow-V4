import { Note } from "./note.entity";

export interface NoteRepository {
  create(data: Omit<Note, "id" | "createdAt">): Promise<Note>;
  findAll(): Promise<Note[]>;
  findById(id: string): Promise<Note | null>;
  update(id: string, data: Partial<Omit<Note, "id" | "createdAt">>): Promise<Note | null>;
  delete(id: string): Promise<boolean>;
}
