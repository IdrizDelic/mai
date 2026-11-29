//export const instant = false;
import { supabase } from "@/lib/supabase/client";
 
//export const dynamic = "force-dynamic";
 
type Note = {
id: number;
created_at: string;
title: string;
content: string | null;
};
 
export default async function NotesPage() {
const { data, error } = await supabase
.from("notes")
.select("id, created_at, title, content")
.order("id", { ascending: true });
 
if (error) {
return (
<main style={{ padding: "2rem" }}>
<h1>Notes</h1>
<p>Database error: {error.message}</p>
</main>
);
}
 
const notes = (data ?? []) as Note[];
 
return (
<main
style={{
maxWidth: "800px",
margin: "0 auto",
padding: "2rem",
fontFamily: "Arial, sans-serif",
}}
>
<h1>Notes from Supabase</h1>
 
<p>
Next.js is reading these records from the local Supabase PostgreSQL
database.
</p>
 
{notes.length === 0 ? (
<p>No notes found.</p>
) : (
<ul style={{ padding: 0, listStyle: "none" }}>
{notes.map((note) => (
<li
key={note.id}
style={{
marginTop: "1rem",
padding: "1rem",
border: "1px solid #cccccc",
borderRadius: "8px",
}}
>
<h2>{note.title}</h2>
 
{note.content && <p>{note.content}</p>}
 
<small>
ID: {note.id} | Created:{" "}
{new Date(note.created_at).toLocaleString()}
</small>
</li>
))}
</ul>
)}
</main>
);
}
