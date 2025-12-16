$paths = @(
"src/app/App.tsx",
"src/entities/note/model/note.types.ts",
"src/entities/note/api/notes.api.ts",
"src/features/notes/hooks/useNotes.ts",
"src/shared/api/http.ts",
"src/shared/ui/NoteCard.tsx",
"src/shared/ui/NoteForm.tsx",
"src/shared/ui/NotesList.tsx",
"src/shared/ui/Toast.tsx",
"src/main.tsx"
)

$paths | ForEach-Object {
    New-Item -ItemType File -Path $_ -Force
}
