import { NoteRepository } from "../../domain/note.repository";

export class ListNotesUseCase {
  constructor(private repo: NoteRepository) {}
  execute() {
    return this.repo.findAll();
  }
}
