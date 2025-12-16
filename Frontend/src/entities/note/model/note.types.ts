export interface Note {
  id: string;
  title: string;
  body: string;
  category?: string;
  createdAt: string;
}

export interface CreateNoteDto {
  title: string;
  body: string;
  category?: string;
}
