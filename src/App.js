import React, { useEffect, useState } from "react";
import "./index.css";
import NotesList from "./components/NotesList";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import api from "./api";

function App() {
    const API_URL = process.env.REACT_APP_API_URL;

  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Fetch all notes
  const loadNotes = async () => {
    const res = await api.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  // Select note
  const handleSelect = (note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  // Save (Create or Update)
 const handleSave = () => {
    if (!title.trim()) {
      alert("Title required");
      return;
    }

    const method = selectedNote ? "PUT" : "POST";
    const url = selectedNote
      ? `${API_URL}/notes/${selectedNote.id}`
      : `${API_URL}/notes`;

    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    })
      .then(() => {
        setTitle("");
        setContent("");
        setSelectedNote(null);
        loadNotes();
      })
      .catch((err) => console.error(err));
  };

  // Delete note
  const handleDelete = (id) => {
    fetch(`${API_URL}/notes/${id}`, {
      method: "DELETE",
    })
      .then(() => loadNotes())
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <NotesList notes={notes} onSelect={handleSelect} onDelete={handleDelete} />

      <div className="editor-preview-container">
        <Editor
          title={title}
          content={content}
          setTitle={setTitle}
          setContent={setContent}
          onSave={handleSave}
        />

        <Preview content={content} />
      </div>
    </div>
  );
}

export default App;