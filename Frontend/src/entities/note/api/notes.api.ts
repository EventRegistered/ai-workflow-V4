import http from "@/shared/api/http";
import { Note, CreateNoteDto } from "../model/note.types";
import { AxiosResponse } from "axios";

export const notesApi = {
list: () =>
  http.get<Note[]>("/notes")
    .then((res: AxiosResponse<Note[]>) => res.data),

get: (id: string) =>
  http.get<Note>(`/notes/${id}`)
    .then((res: AxiosResponse<Note>) => res.data),

create: (data: CreateNoteDto) =>
  http.post<Note>("/notes", data)
    .then((res: AxiosResponse<Note>) => res.data),

update: (id: string, data: Partial<CreateNoteDto>) =>
  http.put<Note>(`/notes/${id}`, data)
    .then((res: AxiosResponse<Note>) => res.data),

remove: (id: string) =>
  http.delete<void>(`/notes/${id}`),

};
