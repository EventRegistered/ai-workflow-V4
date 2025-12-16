import { NoteRepository } from "../../domain/note.repository";
import { Note } from "../../domain/note.entity";
import { getDbPool } from "../../../../shared/database/db";
import { ConnectionPool } from "mssql";
import { randomUUID } from "crypto";

export class MsSqlNoteRepository implements NoteRepository {
  async findAll(): Promise<Note[]> {
    const db = (await getDbPool()) as ConnectionPool;
    const res = await db.request().query("SELECT * FROM notes ORDER BY createdAt DESC");
    return res.recordset;
  }

  async findById(id: string): Promise<Note | null> {
    const db = (await getDbPool()) as ConnectionPool;
    const res = await db.request().input("id", id).query("SELECT * FROM notes WHERE id=@id");
    return res.recordset[0] ?? null;
  }

  async create(data: Omit<Note, "id" | "createdAt">): Promise<Note> {
    const db = (await getDbPool()) as ConnectionPool;
    const id = randomUUID();

    const res = await db
      .request()
      .input("id", id)
      .input("title", data.title)
      .input("body", data.body)
      .input("category", data.category)
      .query(`
        INSERT INTO notes(id,title,body,category)
        OUTPUT INSERTED.*
        VALUES(@id,@title,@body,@category)
      `);

    return res.recordset[0];
  }

  async update(id: string, data: Partial<Omit<Note, "id" | "createdAt">>): Promise<Note | null> {
    const db = (await getDbPool()) as ConnectionPool;
    const res = await db
      .request()
      .input("id", id)
      .input("title", data.title)
      .input("body", data.body)
      .input("category", data.category)
      .query(`
        UPDATE notes SET
          title = ISNULL(@title, title),
          body = ISNULL(@body, body),
          category = ISNULL(@category, category)
        OUTPUT INSERTED.*
        WHERE id=@id
      `);

    return res.recordset[0] ?? null;
  }

  async delete(id: string): Promise<boolean> {
    const db = (await getDbPool()) as ConnectionPool;
    const res = await db.request().input("id", id).query("DELETE FROM notes WHERE id=@id");
    return res.rowsAffected[0] > 0;
  }
}
