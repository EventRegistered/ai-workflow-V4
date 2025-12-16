import { Request, Response } from "express";
import { noteRepository } from "../infrastructure/note.provider";
import {
  ListNotesUseCase,
  CreateNoteUseCase,
  GetNoteUseCase,
  UpdateNoteUseCase,
  DeleteNoteUseCase,
} from "../application/use-cases";

export class NoteController {
  async list(_: Request, res: Response) {
    const notes = await new ListNotesUseCase(noteRepository).execute();
    res.json(notes);
  }

  async create(req: Request, res: Response) {
    const note = await new CreateNoteUseCase(noteRepository).execute(req.body);
    res.status(201).json(note);
  }

  async get(req: Request, res: Response) {
    const note = await new GetNoteUseCase(noteRepository).execute(req.params.id);
    res.json(note);
  }

  async update(req: Request, res: Response) {
    const note = await new UpdateNoteUseCase(noteRepository).execute(req.params.id, req.body);
    res.json(note);
  }

  async delete(req: Request, res: Response) {
    await new DeleteNoteUseCase(noteRepository).execute(req.params.id);
    res.json({ success: true });
  }
}
