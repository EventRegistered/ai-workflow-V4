import express from "express";
import noteRoutes from "./modules/notes/presentation/note.routes";
import { errorMiddleware } from "./shared/middleware/error.middleware";



const app = express();
app.use(express.json());
app.use("/api/notes", noteRoutes);
app.use(errorMiddleware);

app.listen(3000, () => console.log("Server running on port 3000"));
